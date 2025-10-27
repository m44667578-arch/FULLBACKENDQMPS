import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table - supports multiple roles
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  role: text("role").notNull(), // 'principal', 'teacher', 'student', 'parent'
  studentId: text("student_id").unique(), // Auto-generated for students (QMPS-CLASS-XXX)
  classLevel: text("class_level"), // e.g., 'PG', 'KG', '1', '2', etc.
  phone: text("phone"),
  address: text("address"),
  approved: boolean("approved").default(false).notNull(),
  rejectedReason: text("rejected_reason"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Children table - links parents to their students
export const children = pgTable("children", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  parentId: varchar("parent_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  childName: text("child_name").notNull(),
  classLevel: text("class_level").notNull(),
  studentId: text("student_id").notNull(), // Reference to actual student's ID
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Gallery items
export const galleryItems = pgTable("gallery_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  mediaUrl: text("media_url").notNull(),
  mediaType: text("media_type").notNull(), // 'image' or 'video'
  uploadedBy: varchar("uploaded_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Events
export const events = pgTable("events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  mediaUrl: text("media_url"),
  mediaType: text("media_type"), // 'image' or 'video'
  eventDate: timestamp("event_date"),
  createdBy: varchar("created_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Testimonials
export const testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  role: text("role").notNull(), // 'student', 'alumni', 'parent', 'other'
  message: text("message").notNull(),
  approved: boolean("approved").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Student Results
export const results = pgTable("results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: text("student_id").notNull(),
  examName: text("exam_name").notNull(),
  classLevel: text("class_level").notNull(),
  subjects: text("subjects").notNull(), // JSON string of {subject: string, marks: number, totalMarks: number}[]
  totalMarks: integer("total_marks").notNull(),
  obtainedMarks: integer("obtained_marks").notNull(),
  percentage: decimal("percentage", { precision: 5, scale: 2 }).notNull(),
  position: integer("position"),
  remarks: text("remarks"),
  uploadedBy: varchar("uploaded_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Attendance Records
export const attendance = pgTable("attendance", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: text("student_id").notNull(),
  classLevel: text("class_level").notNull(),
  date: timestamp("date").notNull(),
  status: text("status").notNull(), // 'present', 'absent', 'leave', 'holiday'
  markedBy: varchar("marked_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Progress Reports
export const progressReports = pgTable("progress_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: text("student_id").notNull(),
  classLevel: text("class_level").notNull(),
  term: text("term").notNull(),
  academicStrength: text("academic_strength"),
  areasOfImprovement: text("areas_of_improvement"),
  teacherComments: text("teacher_comments"),
  createdBy: varchar("created_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Home Tasks/Assignments
export const homeTasks = pgTable("home_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  classLevel: text("class_level").notNull(),
  subject: text("subject").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  dueDate: timestamp("due_date"),
  assignedBy: varchar("assigned_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Complaints (Teacher to Parent)
export const complaints = pgTable("complaints", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: text("student_id").notNull(),
  studentName: text("student_name").notNull(),
  classLevel: text("class_level").notNull(),
  complaintText: text("complaint_text").notNull(),
  filedBy: varchar("filed_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// System Settings (for counters, etc.)
export const systemSettings = pgTable("system_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  children: many(children),
  galleryItems: many(galleryItems),
  events: many(events),
  results: many(results),
  attendance: many(attendance),
  progressReports: many(progressReports),
  homeTasks: many(homeTasks),
  complaints: many(complaints),
}));

export const childrenRelations = relations(children, ({ one }) => ({
  parent: one(users, {
    fields: [children.parentId],
    references: [users.id],
  }),
}));

export const galleryItemsRelations = relations(galleryItems, ({ one }) => ({
  uploadedBy: one(users, {
    fields: [galleryItems.uploadedBy],
    references: [users.id],
  }),
}));

export const eventsRelations = relations(events, ({ one }) => ({
  createdBy: one(users, {
    fields: [events.createdBy],
    references: [users.id],
  }),
}));

export const resultsRelations = relations(results, ({ one }) => ({
  uploadedBy: one(users, {
    fields: [results.uploadedBy],
    references: [users.id],
  }),
}));

export const attendanceRelations = relations(attendance, ({ one }) => ({
  markedBy: one(users, {
    fields: [attendance.markedBy],
    references: [users.id],
  }),
}));

export const progressReportsRelations = relations(progressReports, ({ one }) => ({
  createdBy: one(users, {
    fields: [progressReports.createdBy],
    references: [users.id],
  }),
}));

export const homeTasksRelations = relations(homeTasks, ({ one }) => ({
  assignedBy: one(users, {
    fields: [homeTasks.assignedBy],
    references: [users.id],
  }),
}));

export const complaintsRelations = relations(complaints, ({ one }) => ({
  filedBy: one(users, {
    fields: [complaints.filedBy],
    references: [users.id],
  }),
}));

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  approved: true,
  studentId: true,
});

export const insertChildSchema = createInsertSchema(children).omit({
  id: true,
  createdAt: true,
});

export const insertGalleryItemSchema = createInsertSchema(galleryItems).omit({
  id: true,
  createdAt: true,
  uploadedBy: true,
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
  createdBy: true,
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
  approved: true,
});

export const insertResultSchema = createInsertSchema(results).omit({
  id: true,
  createdAt: true,
  uploadedBy: true,
});

export const insertAttendanceSchema = createInsertSchema(attendance).omit({
  id: true,
  createdAt: true,
  markedBy: true,
});

export const insertProgressReportSchema = createInsertSchema(progressReports).omit({
  id: true,
  createdAt: true,
  createdBy: true,
});

export const insertHomeTaskSchema = createInsertSchema(homeTasks).omit({
  id: true,
  createdAt: true,
  assignedBy: true,
});

export const insertComplaintSchema = createInsertSchema(complaints).omit({
  id: true,
  createdAt: true,
  filedBy: true,
});

export const insertSystemSettingSchema = createInsertSchema(systemSettings).omit({
  id: true,
  updatedAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertChild = z.infer<typeof insertChildSchema>;
export type Child = typeof children.$inferSelect;

export type InsertGalleryItem = z.infer<typeof insertGalleryItemSchema>;
export type GalleryItem = typeof galleryItems.$inferSelect;

export type InsertEvent = z.infer<typeof insertEventSchema>;
export type Event = typeof events.$inferSelect;

export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;

export type InsertResult = z.infer<typeof insertResultSchema>;
export type Result = typeof results.$inferSelect;

export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;
export type Attendance = typeof attendance.$inferSelect;

export type InsertProgressReport = z.infer<typeof insertProgressReportSchema>;
export type ProgressReport = typeof progressReports.$inferSelect;

export type InsertHomeTask = z.infer<typeof insertHomeTaskSchema>;
export type HomeTask = typeof homeTasks.$inferSelect;

export type InsertComplaint = z.infer<typeof insertComplaintSchema>;
export type Complaint = typeof complaints.$inferSelect;

export type InsertSystemSetting = z.infer<typeof insertSystemSettingSchema>;
export type SystemSetting = typeof systemSettings.$inferSelect;
