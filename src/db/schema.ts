import { pgTable, serial, text, timestamp, integer, boolean, real, varchar } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: text("name").notNull(),
  role: varchar("role", { length: 20 }).notNull().default("citizen"),
  badgeNumber: varchar("badge_number", { length: 50 }),
  department: text("department"),
  rank: varchar("rank", { length: 50 }),
  unit: text("unit"),
  jurisdiction: text("jurisdiction"),
  departmentSeal: text("department_seal"),
  verified: boolean("verified").notNull().default(false),
  trustScore: integer("trust_score").notNull().default(50),
  academyModulesCompleted: integer("academy_modules_completed").notNull().default(0),
  reportsSubmitted: integer("reports_submitted").notNull().default(0),
  reportsVerified: integer("reports_verified").notNull().default(0),
  watchGroupId: integer("watch_group_id"),
  language: varchar("language", { length: 10 }).notNull().default("en"),
  phoneVerified: boolean("phone_verified").notNull().default(false),
  emailVerified: boolean("email_verified").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const incidents = pgTable("incidents", {
  id: serial("id").primaryKey(),
  type: varchar("type", { length: 50 }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  severity: varchar("severity", { length: 20 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("active"),
  dispatchStatus: varchar("dispatch_status", { length: 30 }).default("unassigned"),
  verified: boolean("verified").notNull().default(false),
  anonymous: boolean("anonymous").notNull().default(true),
  assignedOfficerId: integer("assigned_officer_id"),
  caseNumber: varchar("case_number", { length: 50 }),
  aiSuggestedType: varchar("ai_suggested_type", { length: 50 }),
  aiSuggestedSeverity: varchar("ai_suggested_severity", { length: 20 }),
  aiConfidence: real("ai_confidence"),
  reportedAt: timestamp("reported_at").defaultNow().notNull(),
});

export const safetyTips = pgTable("safety_tips", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  author: text("author").notNull(),
  area: text("area"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const trainingModules = pgTable("training_modules", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  content: text("content").notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  difficulty: varchar("difficulty", { length: 20 }).notNull(),
  duration: integer("duration").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const trainingProgress = pgTable("training_progress", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  moduleId: integer("module_id").notNull(),
  completed: boolean("completed").notNull().default(false),
  score: integer("score"),
  completedAt: timestamp("completed_at"),
});

export const safetyReports = pgTable("safety_reports", {
  id: serial("id").primaryKey(),
  type: varchar("type", { length: 50 }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  lat: real("lat"),
  lng: real("lng"),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  reviewedBy: integer("reviewed_by"),
  reviewNotes: text("review_notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const neighborhoodWatches = pgTable("neighborhood_watches", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  area: text("area").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  memberCount: integer("member_count").notNull().default(0),
  safetyScore: integer("safety_score").notNull().default(100),
  leaderId: integer("leader_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const watchMessages = pgTable("watch_messages", {
  id: serial("id").primaryKey(),
  watchGroupId: integer("watch_group_id").notNull(),
  userId: integer("user_id").notNull(),
  userName: text("user_name").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const patrolZones = pgTable("patrol_zones", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  radius: real("radius").notNull().default(1.0),
  priority: varchar("priority", { length: 20 }).notNull().default("medium"),
  assignedOfficerId: integer("assigned_officer_id"),
  active: boolean("active").notNull().default(true),
  incidentCount: integer("incident_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const cases = pgTable("cases", {
  id: serial("id").primaryKey(),
  caseNumber: varchar("case_number", { length: 50 }).notNull().unique(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("open"),
  priority: varchar("priority", { length: 20 }).notNull().default("medium"),
  assignedOfficerId: integer("assigned_officer_id"),
  incidentIds: text("incident_ids"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  severity: varchar("severity", { length: 20 }).notNull(),
  area: text("area"),
  lat: real("lat"),
  lng: real("lng"),
  radius: real("radius"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const safetyFeed = pgTable("safety_feed", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  severity: varchar("severity", { length: 20 }).default("info"),
  author: text("author"),
  area: text("area"),
  pinned: boolean("pinned").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const auditLogs = pgTable("audit_logs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  userName: text("user_name").notNull(),
  action: text("action").notNull(),
  resource: text("resource").notNull(),
  details: text("details"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const resources = pgTable("resources", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  url: text("url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const emergencyContacts = pgTable("emergency_contacts", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  priority: integer("priority").notNull().default(0),
});
