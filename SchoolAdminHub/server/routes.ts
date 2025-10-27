import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import { z } from "zod";

// Session middleware types
declare module "express-session" {
  interface SessionData {
    userId: string;
  }
}

// Middleware to check if user is authenticated
const requireAuth = (req: Request, res: Response, next: Function) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
};

// Middleware to check if user is principal
const requirePrincipal = async (req: Request, res: Response, next: Function) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  const user = await storage.getUser(req.session.userId);
  if (!user || user.role !== "principal") {
    return res.status(403).json({ error: "Forbidden - Principal access required" });
  }
  next();
};

// Generate Student ID with collision check
async function generateStudentId(classLevel: string): Promise<string> {
  // Normalize class level:
  // 1. Remove common prefixes (Grade, Class, etc.) - case insensitive
  // 2. Remove all spaces
  // 3. Convert to uppercase
  let normalizedClass = classLevel
    .replace(/^(grade|class)\s*/i, '')  // Remove "Grade" or "Class" prefix
    .replace(/\s+/g, '')                 // Remove all spaces
    .toUpperCase();                      // Convert to uppercase
  
  // Try to generate a unique ID (start from 001, increment until we find an unused one)
  for (let num = 1; num <= 999; num++) {
    const paddedNum = num.toString().padStart(3, '0');
    const studentId = `QMPS-${normalizedClass}-${paddedNum}`;
    
    // Check if this ID already exists
    const existing = await storage.getUserByStudentId(studentId);
    if (!existing) {
      return studentId;
    }
  }
  
  // Fallback to random if all sequential IDs are taken (very unlikely)
  const randomNum = Math.floor(Math.random() * 900) + 100;
  return `QMPS-${normalizedClass}-${randomNum}`;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication Routes
  app.post("/api/auth/signup", async (req: Request, res: Response) => {
    try {
      const { email, password, fullName, role, classLevel, phone, address, children: childrenData } = req.body;

      // Validate required fields
      if (!email || !password || !fullName || !role) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: "Email already registered" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        fullName,
        role,
        classLevel: classLevel || null,
        phone: phone || null,
        address: address || null,
      });

      // If parent, create children records
      if (role === "parent" && childrenData && Array.isArray(childrenData)) {
        for (const child of childrenData) {
          await storage.createChild({
            parentId: user.id,
            childName: child.childName,
            classLevel: child.classLevel,
            studentId: child.studentId || "",
          });
        }
      }

      res.json({ success: true, message: "Account created. Awaiting principal approval." });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(500).json({ error: "Failed to create account" });
    }
  });

  app.post("/api/auth/login", async (req: Request, res: Response) => {
    try {
      const { type, studentId, code, email, password } = req.body;

      let user;
      
      if (type === "student") {
        // Student login by Student ID
        user = await storage.getUserByStudentId(studentId);
      } else if (type === "staff") {
        // Staff login by School Master Code
        if (code !== "QMPS-512&786") {
          return res.status(401).json({ error: "Invalid School Master Code" });
        }
        user = await storage.getUserByEmail(req.body.password); // Use password field as email for staff
      } else if (type === "principal") {
        // Principal login
        user = await storage.getUserByEmail(email);
      }

      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Check if account is approved (except for principal)
      if (user.role !== "principal" && !user.approved) {
        return res.status(403).json({ error: "Account pending approval" });
      }

      // Verify password
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Set session
      req.session.userId = user.id;
      res.json({ success: true, user: { id: user.id, email: user.email, role: user.role } });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Failed to login" });
    }
  });

  app.post("/api/auth/logout", (req: Request, res: Response) => {
    req.session.destroy(() => {
      res.json({ success: true });
    });
  });

  app.get("/api/auth/me", requireAuth, async (req: Request, res: Response) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ error: "Failed to get user" });
    }
  });

  // User Management Routes (Principal only)
  app.get("/api/users/pending", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const users = await storage.getPendingUsers();
      res.json(users);
    } catch (error) {
      console.error("Get pending users error:", error);
      res.status(500).json({ error: "Failed to get pending users" });
    }
  });

  app.get("/api/users/approved", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const users = await storage.getApprovedUsers();
      res.json(users);
    } catch (error) {
      console.error("Get approved users error:", error);
      res.status(500).json({ error: "Failed to get approved users" });
    }
  });

  app.post("/api/users/:id/approve", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      // Generate Student ID for students
      let studentId = null;
      if (user.role === "student" && user.classLevel) {
        studentId = await generateStudentId(user.classLevel);
      }

      // Approve user
      await storage.updateUser(id, { approved: true, studentId });

      // Update student count if student
      if (user.role === "student") {
        const currentCount = await storage.getSystemSetting("student_count");
        const newCount = currentCount ? parseInt(currentCount.value) + 1 : 951;
        await storage.updateSystemSetting("student_count", newCount.toString());
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Approve user error:", error);
      res.status(500).json({ error: "Failed to approve user" });
    }
  });

  app.post("/api/users/:id/reject", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await storage.deleteUser(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Reject user error:", error);
      res.status(500).json({ error: "Failed to reject user" });
    }
  });

  app.delete("/api/users/:id", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const user = await storage.getUser(id);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      await storage.deleteUser(id);

      // Update student count if student
      if (user.role === "student") {
        const currentCount = await storage.getSystemSetting("student_count");
        const newCount = currentCount ? Math.max(0, parseInt(currentCount.value) - 1) : 950;
        await storage.updateSystemSetting("student_count", newCount.toString());
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Delete user error:", error);
      res.status(500).json({ error: "Failed to delete user" });
    }
  });

  // Children Routes
  app.get("/api/children/:parentId", requireAuth, async (req: Request, res: Response) => {
    try {
      const { parentId } = req.params;
      const children = await storage.getChildrenByParentId(parentId);
      res.json(children);
    } catch (error) {
      console.error("Get children error:", error);
      res.status(500).json({ error: "Failed to get children" });
    }
  });

  // Gallery Routes
  app.get("/api/gallery", async (req: Request, res: Response) => {
    try {
      const items = await storage.getAllGalleryItems();
      res.json(items);
    } catch (error) {
      console.error("Get gallery error:", error);
      res.status(500).json({ error: "Failed to get gallery items" });
    }
  });

  app.post("/api/gallery", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { title, description, mediaUrl, mediaType } = req.body;
      const item = await storage.createGalleryItem(
        { title, description: description || null, mediaUrl, mediaType },
        req.session.userId!
      );
      res.json(item);
    } catch (error) {
      console.error("Create gallery item error:", error);
      res.status(500).json({ error: "Failed to create gallery item" });
    }
  });

  app.delete("/api/gallery/:id", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await storage.deleteGalleryItem(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete gallery item error:", error);
      res.status(500).json({ error: "Failed to delete gallery item" });
    }
  });

  // Events Routes
  app.get("/api/events", async (req: Request, res: Response) => {
    try {
      const events = await storage.getAllEvents();
      res.json(events);
    } catch (error) {
      console.error("Get events error:", error);
      res.status(500).json({ error: "Failed to get events" });
    }
  });

  app.get("/api/events/recent", async (req: Request, res: Response) => {
    try {
      const events = await storage.getRecentEvents(3);
      res.json(events);
    } catch (error) {
      console.error("Get recent events error:", error);
      res.status(500).json({ error: "Failed to get recent events" });
    }
  });

  app.post("/api/events", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { title, description, mediaUrl, mediaType, eventDate } = req.body;
      const event = await storage.createEvent(
        {
          title,
          description,
          mediaUrl: mediaUrl || null,
          mediaType: mediaType || null,
          eventDate: eventDate ? new Date(eventDate) : null,
        },
        req.session.userId!
      );
      res.json(event);
    } catch (error) {
      console.error("Create event error:", error);
      res.status(500).json({ error: "Failed to create event" });
    }
  });

  app.delete("/api/events/:id", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await storage.deleteEvent(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete event error:", error);
      res.status(500).json({ error: "Failed to delete event" });
    }
  });

  // Testimonials Routes
  app.get("/api/testimonials/all", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const testimonials = await storage.getAllTestimonials();
      res.json(testimonials);
    } catch (error) {
      console.error("Get all testimonials error:", error);
      res.status(500).json({ error: "Failed to get testimonials" });
    }
  });

  app.get("/api/testimonials/approved", async (req: Request, res: Response) => {
    try {
      const testimonials = await storage.getApprovedTestimonials();
      res.json(testimonials);
    } catch (error) {
      console.error("Get approved testimonials error:", error);
      res.status(500).json({ error: "Failed to get approved testimonials" });
    }
  });

  app.post("/api/testimonials", async (req: Request, res: Response) => {
    try {
      const { name, role, message } = req.body;
      const testimonial = await storage.createTestimonial({ name, role, message });
      res.json(testimonial);
    } catch (error) {
      console.error("Create testimonial error:", error);
      res.status(500).json({ error: "Failed to create testimonial" });
    }
  });

  app.post("/api/testimonials/:id/approve", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await storage.approveTestimonial(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Approve testimonial error:", error);
      res.status(500).json({ error: "Failed to approve testimonial" });
    }
  });

  app.delete("/api/testimonials/:id", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await storage.deleteTestimonial(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Delete testimonial error:", error);
      res.status(500).json({ error: "Failed to delete testimonial" });
    }
  });

  // Results Routes
  app.get("/api/results/student/:studentId", requireAuth, async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;
      const results = await storage.getResultsByStudentId(studentId);
      res.json(results);
    } catch (error) {
      console.error("Get results error:", error);
      res.status(500).json({ error: "Failed to get results" });
    }
  });

  app.post("/api/results", requirePrincipal, async (req: Request, res: Response) => {
    try {
      const { studentId, examName, classLevel, subjects, totalMarks, obtainedMarks, percentage, position, remarks } = req.body;
      const result = await storage.createResult(
        {
          studentId,
          examName,
          classLevel,
          subjects,
          totalMarks,
          obtainedMarks,
          percentage,
          position: position || null,
          remarks: remarks || null,
        },
        req.session.userId!
      );
      res.json(result);
    } catch (error) {
      console.error("Create result error:", error);
      res.status(500).json({ error: "Failed to create result" });
    }
  });

  // Attendance Routes
  app.get("/api/attendance/student/:studentId", requireAuth, async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;
      const attendance = await storage.getAttendanceByStudentId(studentId);
      res.json(attendance);
    } catch (error) {
      console.error("Get attendance error:", error);
      res.status(500).json({ error: "Failed to get attendance" });
    }
  });

  app.post("/api/attendance", requireAuth, async (req: Request, res: Response) => {
    try {
      const { studentId, classLevel, date, status } = req.body;
      const attendance = await storage.createAttendance(
        {
          studentId,
          classLevel,
          date: new Date(date),
          status,
        },
        req.session.userId!
      );
      res.json(attendance);
    } catch (error) {
      console.error("Create attendance error:", error);
      res.status(500).json({ error: "Failed to create attendance" });
    }
  });

  // Progress Reports Routes
  app.get("/api/progress-reports/student/:studentId", requireAuth, async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;
      const reports = await storage.getProgressReportsByStudentId(studentId);
      res.json(reports);
    } catch (error) {
      console.error("Get progress reports error:", error);
      res.status(500).json({ error: "Failed to get progress reports" });
    }
  });

  // Home Tasks Routes
  app.get("/api/home-tasks/class/:classLevel", requireAuth, async (req: Request, res: Response) => {
    try {
      const { classLevel } = req.params;
      const tasks = await storage.getHomeTasksByClass(classLevel);
      res.json(tasks);
    } catch (error) {
      console.error("Get home tasks error:", error);
      res.status(500).json({ error: "Failed to get home tasks" });
    }
  });

  // Complaints Routes
  app.get("/api/complaints/student/:studentId", requireAuth, async (req: Request, res: Response) => {
    try {
      const { studentId } = req.params;
      const complaints = await storage.getComplaintsByStudentId(studentId);
      res.json(complaints);
    } catch (error) {
      console.error("Get complaints error:", error);
      res.status(500).json({ error: "Failed to get complaints" });
    }
  });

  app.post("/api/complaints", requireAuth, async (req: Request, res: Response) => {
    try {
      const { studentId, studentName, classLevel, complaintText } = req.body;
      const complaint = await storage.createComplaint(
        {
          studentId,
          studentName,
          classLevel,
          complaintText,
        },
        req.session.userId!
      );
      res.json(complaint);
    } catch (error) {
      console.error("Create complaint error:", error);
      res.status(500).json({ error: "Failed to create complaint" });
    }
  });

  // System Settings Routes
  app.get("/api/system-settings", async (req: Request, res: Response) => {
    try {
      const settings = await storage.getSystemSettings();
      res.json(settings);
    } catch (error) {
      console.error("Get system settings error:", error);
      res.status(500).json({ error: "Failed to get system settings" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
