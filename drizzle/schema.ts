import { decimal, int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extended with userType to distinguish between learners, creators, institutions, and reviewers.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  userType: mysqlEnum("userType", ["learner", "creator", "institution", "reviewer", "employer"]).notNull().default("learner"),
  bio: text("bio"),
  profileImageUrl: varchar("profileImageUrl", { length: 512 }),
  credentials: text("credentials"), // JSON: degree, certifications, experience
  reputationScore: decimal("reputationScore", { precision: 5, scale: 2 }).default("0.00"),
  crdBalance: decimal("crdBalance", { precision: 18, scale: 2 }).default("0.00"), // CRD token balance
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Courses table - stores all course information
 */
export const courses = mysqlTable("courses", {
  id: int("id").autoincrement().primaryKey(),
  creatorId: int("creatorId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  field: varchar("field", { length: 100 }).notNull(), // e.g., "Fintech", "Healthcare", "Cybersecurity"
  subfield: varchar("subfield", { length: 100 }), // e.g., "Blockchain Development"
  duration: int("duration").notNull(), // Duration in days
  level: mysqlEnum("level", ["foundation", "professional", "specialist"]).notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(), // Price in USD
  priceInCrd: decimal("priceInCrd", { precision: 18, scale: 2 }), // Price in CRD tokens
  learningOutcomes: text("learningOutcomes"), // JSON array of learning outcomes
  modules: text("modules"), // JSON array of module structure
  practicalActions: text("practicalActions"), // JSON array of verifiable real-world actions
  status: mysqlEnum("status", ["draft", "submitted", "vetting", "accreditation", "accredited", "rejected", "archived"]).default("draft"),
  accreditationStatus: mysqlEnum("accreditationStatus", ["pending", "accredited", "accredited_with_revisions", "rejected"]),
  aiVettingScore: decimal("aiVettingScore", { precision: 5, scale: 2 }), // 0-100
  plagiarismScore: decimal("plagiarismScore", { precision: 5, scale: 2 }), // 0-100 (0 = no plagiarism)
  qualityScore: decimal("qualityScore", { precision: 5, scale: 2 }), // 0-100
  fidelityScore: decimal("fidelityScore", { precision: 5, scale: 2 }), // 0-100
  noveltyScore: decimal("noveltyScore", { precision: 5, scale: 2 }), // 0-100
  averageRating: decimal("averageRating", { precision: 3, scale: 2 }), // 0-5
  enrollmentCount: int("enrollmentCount").default(0),
  blockchainHash: varchar("blockchainHash", { length: 255 }), // Blockchain transaction hash for credential
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  publishedAt: timestamp("publishedAt"),
});

export type Course = typeof courses.$inferSelect;
export type InsertCourse = typeof courses.$inferInsert;

/**
 * Course enrollments - tracks learner enrollment in courses
 */
export const enrollments = mysqlTable("enrollments", {
  id: int("id").autoincrement().primaryKey(),
  learnerId: int("learnerId").notNull(),
  courseId: int("courseId").notNull(),
  status: mysqlEnum("status", ["enrolled", "in_progress", "completed", "dropped", "suspended"]).default("enrolled"),
  progressPercentage: int("progressPercentage").default(0), // 0-100
  completedModules: int("completedModules").default(0),
  totalModules: int("totalModules").notNull(),
  practicalActionsCompleted: text("practicalActionsCompleted"), // JSON array of completed action IDs
  certificateIssued: boolean("certificateIssued").default(false),
  certificateUrl: varchar("certificateUrl", { length: 512 }),
  blockchainCredentialHash: varchar("blockchainCredentialHash", { length: 255 }), // Blockchain hash of credential
  enrolledAt: timestamp("enrolledAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Enrollment = typeof enrollments.$inferSelect;
export type InsertEnrollment = typeof enrollments.$inferInsert;

/**
 * Course reviewers - tracks which reviewers are assigned to review a course
 */
export const courseReviewers = mysqlTable("courseReviewers", {
  id: int("id").autoincrement().primaryKey(),
  courseId: int("courseId").notNull(),
  reviewerId: int("reviewerId").notNull(),
  reviewerCategory: mysqlEnum("reviewerCategory", ["subject_matter_expert", "pedagogical_expert", "industry_practitioner", "emerging_market_expert"]).notNull(),
  status: mysqlEnum("status", ["invited", "accepted", "declined", "completed", "suspended"]).default("invited"),
  score: decimal("score", { precision: 5, scale: 2 }), // 1-5 rating
  reviewContent: text("reviewContent"), // Detailed review text
  rubricScores: text("rubricScores"), // JSON: scores for each rubric dimension
  crdEarned: decimal("crdEarned", { precision: 10, scale: 2 }).default("0.00"),
  reviewedAt: timestamp("reviewedAt"),
  invitedAt: timestamp("invitedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CourseReviewer = typeof courseReviewers.$inferSelect;
export type InsertCourseReviewer = typeof courseReviewers.$inferInsert;

/**
 * Degrees - aggregated degree programs created by institutions
 */
export const degrees = mysqlTable("degrees", {
  id: int("id").autoincrement().primaryKey(),
  institutionId: int("institutionId").notNull(),
  title: varchar("title", { length: 255 }).notNull(), // e.g., "Bachelor of Science in Fintech"
  description: text("description"),
  field: varchar("field", { length: 100 }).notNull(),
  totalDuration: int("totalDuration").notNull(), // Duration in days
  requiredCourses: text("requiredCourses"), // JSON array of course IDs
  learningOutcomes: text("learningOutcomes"), // JSON array
  aggregationFee: decimal("aggregationFee", { precision: 10, scale: 2 }).notNull(), // Fee charged by institution
  status: mysqlEnum("status", ["draft", "active", "archived"]).default("draft"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Degree = typeof degrees.$inferSelect;
export type InsertDegree = typeof degrees.$inferInsert;

/**
 * Degree enrollments - tracks learner enrollment in aggregated degrees
 */
export const degreeEnrollments = mysqlTable("degreeEnrollments", {
  id: int("id").autoincrement().primaryKey(),
  learnerId: int("learnerId").notNull(),
  degreeId: int("degreeId").notNull(),
  status: mysqlEnum("status", ["enrolled", "in_progress", "completed", "dropped"]).default("enrolled"),
  progressPercentage: int("progressPercentage").default(0),
  completedCourses: int("completedCourses").default(0),
  totalCourses: int("totalCourses").notNull(),
  degreeCredentialIssued: boolean("degreeCredentialIssued").default(false),
  degreeCredentialUrl: varchar("degreeCredentialUrl", { length: 512 }),
  blockchainDegreeHash: varchar("blockchainDegreeHash", { length: 255 }),
  enrolledAt: timestamp("enrolledAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DegreeEnrollment = typeof degreeEnrollments.$inferSelect;
export type InsertDegreeEnrollment = typeof degreeEnrollments.$inferInsert;

/**
 * Learner enquiries - learners post degree enquiries that institutions can respond to
 */
export const learnerEnquiries = mysqlTable("learnerEnquiries", {
  id: int("id").autoincrement().primaryKey(),
  learnerId: int("learnerId").notNull(),
  desiredDegree: varchar("desiredDegree", { length: 255 }).notNull(),
  field: varchar("field", { length: 100 }).notNull(),
  background: text("background"), // Learner's background and experience
  geographicPreference: varchar("geographicPreference", { length: 100 }),
  languagePreference: varchar("languagePreference", { length: 50 }),
  budget: decimal("budget", { precision: 10, scale: 2 }),
  status: mysqlEnum("status", ["active", "matched", "closed"]).default("active"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt"), // 30 days from creation
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type LearnerEnquiry = typeof learnerEnquiries.$inferSelect;
export type InsertLearnerEnquiry = typeof learnerEnquiries.$inferInsert;

/**
 * Institutional proposals - institutions respond to learner enquiries with degree proposals
 */
export const institutionalProposals = mysqlTable("institutionalProposals", {
  id: int("id").autoincrement().primaryKey(),
  enquiryId: int("enquiryId").notNull(),
  institutionId: int("institutionId").notNull(),
  degreeId: int("degreeId"),
  proposedCourses: text("proposedCourses"), // JSON array of course IDs
  gapCourses: text("gapCourses"), // JSON array of courses that need to be created
  aggregationFee: decimal("aggregationFee", { precision: 10, scale: 2 }).notNull(),
  timeline: int("timeline").notNull(), // Timeline in days
  status: mysqlEnum("status", ["proposed", "accepted", "rejected", "in_progress", "completed"]).default("proposed"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  respondedAt: timestamp("respondedAt"),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InstitutionalProposal = typeof institutionalProposals.$inferSelect;
export type InsertInstitutionalProposal = typeof institutionalProposals.$inferInsert;

/**
 * CRD transactions - tracks all CRD token transfers and rewards
 */
export const crdTransactions = mysqlTable("crdTransactions", {
  id: int("id").autoincrement().primaryKey(),
  fromUserId: int("fromUserId"),
  toUserId: int("toUserId").notNull(),
  amount: decimal("amount", { precision: 18, scale: 2 }).notNull(),
  transactionType: mysqlEnum("transactionType", ["review_reward", "course_purchase", "aggregation_fee", "staking", "slashing", "bonus", "transfer"]).notNull(),
  referenceId: int("referenceId"), // ID of related entity (course, enrollment, etc.)
  referenceType: varchar("referenceType", { length: 50 }), // Type of reference (course, review, etc.)
  description: text("description"),
  blockchainHash: varchar("blockchainHash", { length: 255 }), // Blockchain transaction hash
  status: mysqlEnum("status", ["pending", "completed", "failed", "reversed"]).default("pending"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export type CrdTransaction = typeof crdTransactions.$inferSelect;
export type InsertCrdTransaction = typeof crdTransactions.$inferInsert;

/**
 * Credentials - blockchain-verified credentials issued for course completion
 */
export const credentials = mysqlTable("credentials", {
  id: int("id").autoincrement().primaryKey(),
  learnerId: int("learnerId").notNull(),
  courseId: int("courseId"),
  degreeId: int("degreeId"),
  credentialType: mysqlEnum("credentialType", ["course_completion", "degree_completion", "learning_pathway", "specialization"]).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  issuedBy: int("issuedBy").notNull(), // Institution or Credence ID
  blockchainHash: varchar("blockchainHash", { length: 255 }).notNull(), // Blockchain hash
  blockchainNetwork: varchar("blockchainNetwork", { length: 50 }).default("polygon"), // Blockchain network
  credentialUrl: varchar("credentialUrl", { length: 512 }), // URL to view credential
  verificationUrl: varchar("verificationUrl", { length: 512 }), // URL to verify credential
  qrCode: varchar("qrCode", { length: 512 }), // QR code for verification
  issuedAt: timestamp("issuedAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt"), // Optional expiration
  revokedAt: timestamp("revokedAt"), // If revoked
  metadata: text("metadata"), // JSON: additional credential data
});

export type Credential = typeof credentials.$inferSelect;
export type InsertCredential = typeof credentials.$inferInsert;

/**
 * Relations for Drizzle ORM
 */
export const usersRelations = relations(users, ({ many }) => ({
  createdCourses: many(courses),
  enrollments: many(enrollments),
  courseReviews: many(courseReviewers),
  crdTransactionsOut: many(crdTransactions, { relationName: "from" }),
  crdTransactionsIn: many(crdTransactions, { relationName: "to" }),
  credentials: many(credentials),
}));

export const coursesRelations = relations(courses, ({ one, many }) => ({
  creator: one(users, { fields: [courses.creatorId], references: [users.id] }),
  enrollments: many(enrollments),
  reviewers: many(courseReviewers),
  credentials: many(credentials),
}));

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  learner: one(users, { fields: [enrollments.learnerId], references: [users.id] }),
  course: one(courses, { fields: [enrollments.courseId], references: [courses.id] }),
}));

export const courseReviewersRelations = relations(courseReviewers, ({ one }) => ({
  course: one(courses, { fields: [courseReviewers.courseId], references: [courses.id] }),
  reviewer: one(users, { fields: [courseReviewers.reviewerId], references: [users.id] }),
}));

export const degreesRelations = relations(degrees, ({ one, many }) => ({
  institution: one(users, { fields: [degrees.institutionId], references: [users.id] }),
  enrollments: many(degreeEnrollments),
  credentials: many(credentials),
}));

export const degreeEnrollmentsRelations = relations(degreeEnrollments, ({ one }) => ({
  learner: one(users, { fields: [degreeEnrollments.learnerId], references: [users.id] }),
  degree: one(degrees, { fields: [degreeEnrollments.degreeId], references: [degrees.id] }),
}));

export const learnerEnquiriesRelations = relations(learnerEnquiries, ({ one, many }) => ({
  learner: one(users, { fields: [learnerEnquiries.learnerId], references: [users.id] }),
  proposals: many(institutionalProposals),
}));

export const institutionalProposalsRelations = relations(institutionalProposals, ({ one }) => ({
  enquiry: one(learnerEnquiries, { fields: [institutionalProposals.enquiryId], references: [learnerEnquiries.id] }),
  institution: one(users, { fields: [institutionalProposals.institutionId], references: [users.id] }),
  degree: one(degrees, { fields: [institutionalProposals.degreeId], references: [degrees.id] }),
}));

export const crdTransactionsRelations = relations(crdTransactions, ({ one }) => ({
  from: one(users, { fields: [crdTransactions.fromUserId], references: [users.id], relationName: "from" }),
  to: one(users, { fields: [crdTransactions.toUserId], references: [users.id], relationName: "to" }),
}));

export const credentialsRelations = relations(credentials, ({ one }) => ({
  learner: one(users, { fields: [credentials.learnerId], references: [users.id] }),
  course: one(courses, { fields: [credentials.courseId], references: [courses.id] }),
  degree: one(degrees, { fields: [credentials.degreeId], references: [degrees.id] }),
  issuedByUser: one(users, { fields: [credentials.issuedBy], references: [users.id] }),
}));

