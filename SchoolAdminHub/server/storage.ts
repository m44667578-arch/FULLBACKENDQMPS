// Reference: blueprint:javascript_database
import {
  users,
  children,
  galleryItems,
  events,
  testimonials,
  results,
  attendance,
  progressReports,
  homeTasks,
  complaints,
  systemSettings,
  type User,
  type InsertUser,
  type Child,
  type InsertChild,
  type GalleryItem,
  type InsertGalleryItem,
  type Event,
  type InsertEvent,
  type Testimonial,
  type InsertTestimonial,
  type Result,
  type InsertResult,
  type Attendance,
  type InsertAttendance,
  type ProgressReport,
  type InsertProgressReport,
  type HomeTask,
  type InsertHomeTask,
  type Complaint,
  type InsertComplaint,
  type SystemSetting,
  type InsertSystemSetting,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByStudentId(studentId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<void>;
  getPendingUsers(): Promise<User[]>;
  getApprovedUsers(): Promise<User[]>;

  // Children
  getChildrenByParentId(parentId: string): Promise<Child[]>;
  createChild(child: InsertChild): Promise<Child>;

  // Gallery
  getAllGalleryItems(): Promise<GalleryItem[]>;
  createGalleryItem(item: InsertGalleryItem, uploadedBy: string): Promise<GalleryItem>;
  deleteGalleryItem(id: string): Promise<void>;

  // Events
  getAllEvents(): Promise<Event[]>;
  getRecentEvents(limit: number): Promise<Event[]>;
  createEvent(event: InsertEvent, createdBy: string): Promise<Event>;
  deleteEvent(id: string): Promise<void>;

  // Testimonials
  getAllTestimonials(): Promise<Testimonial[]>;
  getApprovedTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  approveTestimonial(id: string): Promise<void>;
  deleteTestimonial(id: string): Promise<void>;

  // Results
  getResultsByStudentId(studentId: string): Promise<Result[]>;
  createResult(result: InsertResult, uploadedBy: string): Promise<Result>;

  // Attendance
  getAttendanceByStudentId(studentId: string): Promise<Attendance[]>;
  createAttendance(attendance: InsertAttendance, markedBy: string): Promise<Attendance>;

  // Progress Reports
  getProgressReportsByStudentId(studentId: string): Promise<ProgressReport[]>;
  createProgressReport(report: InsertProgressReport, createdBy: string): Promise<ProgressReport>;

  // Home Tasks
  getHomeTasksByClass(classLevel: string): Promise<HomeTask[]>;
  createHomeTask(task: InsertHomeTask, assignedBy: string): Promise<HomeTask>;

  // Complaints
  getComplaintsByStudentId(studentId: string): Promise<Complaint[]>;
  createComplaint(complaint: InsertComplaint, filedBy: string): Promise<Complaint>;

  // System Settings
  getSystemSettings(): Promise<SystemSetting[]>;
  getSystemSetting(key: string): Promise<SystemSetting | undefined>;
  updateSystemSetting(key: string, value: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async getUserByStudentId(studentId: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.studentId, studentId));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db.update(users).set(updates).where(eq(users.id, id)).returning();
    return user || undefined;
  }

  async deleteUser(id: string): Promise<void> {
    await db.delete(users).where(eq(users.id, id));
  }

  async getPendingUsers(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.approved, false)).orderBy(desc(users.createdAt));
  }

  async getApprovedUsers(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.approved, true)).orderBy(desc(users.createdAt));
  }

  // Children
  async getChildrenByParentId(parentId: string): Promise<Child[]> {
    return await db.select().from(children).where(eq(children.parentId, parentId));
  }

  async createChild(insertChild: InsertChild): Promise<Child> {
    const [child] = await db.insert(children).values(insertChild).returning();
    return child;
  }

  // Gallery
  async getAllGalleryItems(): Promise<GalleryItem[]> {
    return await db.select().from(galleryItems).orderBy(desc(galleryItems.createdAt));
  }

  async createGalleryItem(item: InsertGalleryItem, uploadedBy: string): Promise<GalleryItem> {
    const [galleryItem] = await db.insert(galleryItems).values({ ...item, uploadedBy }).returning();
    return galleryItem;
  }

  async deleteGalleryItem(id: string): Promise<void> {
    await db.delete(galleryItems).where(eq(galleryItems.id, id));
  }

  // Events
  async getAllEvents(): Promise<Event[]> {
    return await db.select().from(events).orderBy(desc(events.createdAt));
  }

  async getRecentEvents(limit: number): Promise<Event[]> {
    return await db.select().from(events).orderBy(desc(events.createdAt)).limit(limit);
  }

  async createEvent(event: InsertEvent, createdBy: string): Promise<Event> {
    const [newEvent] = await db.insert(events).values({ ...event, createdBy }).returning();
    return newEvent;
  }

  async deleteEvent(id: string): Promise<void> {
    await db.delete(events).where(eq(events.id, id));
  }

  // Testimonials
  async getAllTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
  }

  async getApprovedTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials).where(eq(testimonials.approved, true)).orderBy(desc(testimonials.createdAt));
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const [testimonial] = await db.insert(testimonials).values(insertTestimonial).returning();
    return testimonial;
  }

  async approveTestimonial(id: string): Promise<void> {
    await db.update(testimonials).set({ approved: true }).where(eq(testimonials.id, id));
  }

  async deleteTestimonial(id: string): Promise<void> {
    await db.delete(testimonials).where(eq(testimonials.id, id));
  }

  // Results
  async getResultsByStudentId(studentId: string): Promise<Result[]> {
    return await db.select().from(results).where(eq(results.studentId, studentId)).orderBy(desc(results.createdAt));
  }

  async createResult(insertResult: InsertResult, uploadedBy: string): Promise<Result> {
    const [result] = await db.insert(results).values({ ...insertResult, uploadedBy }).returning();
    return result;
  }

  // Attendance
  async getAttendanceByStudentId(studentId: string): Promise<Attendance[]> {
    return await db.select().from(attendance).where(eq(attendance.studentId, studentId)).orderBy(desc(attendance.date));
  }

  async createAttendance(insertAttendance: InsertAttendance, markedBy: string): Promise<Attendance> {
    const [record] = await db.insert(attendance).values({ ...insertAttendance, markedBy }).returning();
    return record;
  }

  // Progress Reports
  async getProgressReportsByStudentId(studentId: string): Promise<ProgressReport[]> {
    return await db.select().from(progressReports).where(eq(progressReports.studentId, studentId)).orderBy(desc(progressReports.createdAt));
  }

  async createProgressReport(insertReport: InsertProgressReport, createdBy: string): Promise<ProgressReport> {
    const [report] = await db.insert(progressReports).values({ ...insertReport, createdBy }).returning();
    return report;
  }

  // Home Tasks
  async getHomeTasksByClass(classLevel: string): Promise<HomeTask[]> {
    return await db.select().from(homeTasks).where(eq(homeTasks.classLevel, classLevel)).orderBy(desc(homeTasks.createdAt));
  }

  async createHomeTask(insertTask: InsertHomeTask, assignedBy: string): Promise<HomeTask> {
    const [task] = await db.insert(homeTasks).values({ ...insertTask, assignedBy }).returning();
    return task;
  }

  // Complaints
  async getComplaintsByStudentId(studentId: string): Promise<Complaint[]> {
    return await db.select().from(complaints).where(eq(complaints.studentId, studentId)).orderBy(desc(complaints.createdAt));
  }

  async createComplaint(insertComplaint: InsertComplaint, filedBy: string): Promise<Complaint> {
    const [complaint] = await db.insert(complaints).values({ ...insertComplaint, filedBy }).returning();
    return complaint;
  }

  // System Settings
  async getSystemSettings(): Promise<SystemSetting[]> {
    return await db.select().from(systemSettings);
  }

  async getSystemSetting(key: string): Promise<SystemSetting | undefined> {
    const [setting] = await db.select().from(systemSettings).where(eq(systemSettings.key, key));
    return setting || undefined;
  }

  async updateSystemSetting(key: string, value: string): Promise<void> {
    const existing = await this.getSystemSetting(key);
    if (existing) {
      await db.update(systemSettings).set({ value, updatedAt: new Date() }).where(eq(systemSettings.key, key));
    } else {
      await db.insert(systemSettings).values({ key, value });
    }
  }
}

export const storage = new DatabaseStorage();
