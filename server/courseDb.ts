import { eq, and, desc, asc } from "drizzle-orm";
import { getDb } from "./db";
import {
  courses,
  enrollments,
  courseReviewers,
  degrees,
  degreeEnrollments,
  learnerEnquiries,
  institutionalProposals,
  crdTransactions,
  credentials,
  InsertCourse,
  InsertEnrollment,
  InsertCourseReviewer,
  InsertDegree,
  InsertCrdTransaction,
  InsertCredential,
} from "../drizzle/schema";

/**
 * Course Operations
 */

export async function createCourse(courseData: InsertCourse) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(courses).values(courseData);
  return result;
}

export async function getCourseById(courseId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(courses).where(eq(courses.id, courseId)).limit(1);
  return result[0];
}

export async function getCoursesByCreator(creatorId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.select().from(courses).where(eq(courses.creatorId, creatorId)).orderBy(desc(courses.createdAt));
}

export async function getAccreditedCourses() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(courses)
    .where(eq(courses.status, "accredited"))
    .orderBy(desc(courses.enrollmentCount));
}

export async function getCoursesByField(field: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(courses)
    .where(and(eq(courses.field, field), eq(courses.status, "accredited")))
    .orderBy(desc(courses.enrollmentCount));
}

export async function updateCourseStatus(courseId: number, status: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(courses).set({ status: status as any, updatedAt: new Date() }).where(eq(courses.id, courseId));
}

export async function updateCourseVettingScores(
  courseId: number,
  scores: {
    aiVettingScore: number;
    plagiarismScore: number;
    qualityScore: number;
    fidelityScore: number;
    noveltyScore: number;
  }
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.update(courses).set({ 
    aiVettingScore: scores.aiVettingScore as any,
    plagiarismScore: scores.plagiarismScore as any,
    qualityScore: scores.qualityScore as any,
    fidelityScore: scores.fidelityScore as any,
    noveltyScore: scores.noveltyScore as any,
    updatedAt: new Date() 
  }).where(eq(courses.id, courseId));
}

/**
 * Enrollment Operations
 */

export async function enrollLearner(enrollmentData: InsertEnrollment) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(enrollments).values(enrollmentData);

  // Increment enrollment count
  await db
    .update(courses)
    .set({ enrollmentCount: (await getCourseById(enrollmentData.courseId))?.enrollmentCount || 0 + 1 })
    .where(eq(courses.id, enrollmentData.courseId));

  return result;
}

export async function getEnrollment(learnerId: number, courseId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(enrollments)
    .where(and(eq(enrollments.learnerId, learnerId), eq(enrollments.courseId, courseId)))
    .limit(1);

  return result[0];
}

export async function getLearnerEnrollments(learnerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.select().from(enrollments).where(eq(enrollments.learnerId, learnerId)).orderBy(desc(enrollments.enrolledAt));
}

export async function updateEnrollmentProgress(
  enrollmentId: number,
  progressPercentage: number,
  completedModules: number,
  status?: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const updateData: any = {
    progressPercentage,
    completedModules,
    updatedAt: new Date(),
  };

  if (status) {
    updateData.status = status;
  }

  if (progressPercentage === 100) {
    updateData.completedAt = new Date();
    updateData.status = "completed";
  }

  return db.update(enrollments).set(updateData).where(eq(enrollments.id, enrollmentId));
}

/**
 * Course Reviewer Operations
 */

export async function assignReviewers(courseId: number, reviewerIds: number[], categories: string[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const reviewerData = reviewerIds.map((reviewerId, index) => ({
    courseId,
    reviewerId,
    reviewerCategory: categories[index] as any,
    status: "invited" as const,
  }));

  return db.insert(courseReviewers).values(reviewerData);
}

export async function getCourseReviewers(courseId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.select().from(courseReviewers).where(eq(courseReviewers.courseId, courseId));
}

export async function submitReview(
  reviewerId: number,
  courseId: number,
  score: number,
  reviewContent: string,
  rubricScores: Record<string, number>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Calculate CRD earned based on review quality
  const crdEarned = score >= 4.5 ? 200 : score >= 4 ? 175 : score >= 3.5 ? 150 : 75;

  const result = await db
    .update(courseReviewers)
    .set({
      status: "completed",
      score: score as any,
      reviewContent,
      rubricScores: JSON.stringify(rubricScores),
      crdEarned: crdEarned as any,
      reviewedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(and(eq(courseReviewers.courseId, courseId), eq(courseReviewers.reviewerId, reviewerId)));

  // Award CRD to reviewer
  await awardCRD(reviewerId, crdEarned, "review_reward", courseId, "course");

  return result;
}

/**
 * Degree Operations
 */

export async function createDegree(degreeData: InsertDegree) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(degrees).values(degreeData);
}

export async function getDegreeById(degreeId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.select().from(degrees).where(eq(degrees.id, degreeId)).limit(1);
  return result[0];
}

export async function getInstitutionDegrees(institutionId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.select().from(degrees).where(eq(degrees.institutionId, institutionId)).orderBy(desc(degrees.createdAt));
}

export async function getDegreesByField(field: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(degrees)
    .where(and(eq(degrees.field, field), eq(degrees.status, "active")))
    .orderBy(asc(degrees.aggregationFee));
}

/**
 * Learner Enquiry Operations
 */

export async function createEnquiry(enquiryData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30); // 30 days expiration

  return db.insert(learnerEnquiries).values({
    ...enquiryData,
    expiresAt,
  });
}

export async function getActiveEnquiries() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const now = new Date();
  return db
    .select()
    .from(learnerEnquiries)
    .where(and(eq(learnerEnquiries.status, "active")))
    .orderBy(desc(learnerEnquiries.createdAt));
}

export async function getEnquiriesByField(field: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(learnerEnquiries)
    .where(and(eq(learnerEnquiries.field, field), eq(learnerEnquiries.status, "active")))
    .orderBy(desc(learnerEnquiries.createdAt));
}

/**
 * Institutional Proposal Operations
 */

export async function submitProposal(proposalData: any) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(institutionalProposals).values({
    ...proposalData,
    status: "proposed",
    createdAt: new Date(),
  });
}

export async function getProposalsForEnquiry(enquiryId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(institutionalProposals)
    .where(eq(institutionalProposals.enquiryId, enquiryId))
    .orderBy(asc(institutionalProposals.aggregationFee));
}

export async function acceptProposal(proposalId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const proposal = await db
    .select()
    .from(institutionalProposals)
    .where(eq(institutionalProposals.id, proposalId))
    .limit(1);

  if (!proposal[0]) throw new Error("Proposal not found");

  // Update proposal status
  await db
    .update(institutionalProposals)
    .set({ status: "accepted", respondedAt: new Date() })
    .where(eq(institutionalProposals.id, proposalId));

  // Update enquiry status
  await db
    .update(learnerEnquiries)
    .set({ status: "matched" })
    .where(eq(learnerEnquiries.id, proposal[0].enquiryId));

  // Award CRD to institution (25% of aggregation fee)
  const aggregationFee = parseFloat(proposal[0].aggregationFee as any) || 0;
  const credenceShare = aggregationFee * 0.25;
  const institutionShare = aggregationFee * 0.75;

  await awardCRD(proposal[0].institutionId, institutionShare, "aggregation_fee", proposalId, "proposal");

  return proposal[0];
}

/**
 * CRD Token Operations
 */

export async function awardCRD(
  userId: number,
  amount: number,
  transactionType: string,
  referenceId: number,
  referenceType: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  // Create transaction record
  await db.insert(crdTransactions).values({
    toUserId: userId,
    amount: amount as any,
    transactionType: transactionType as any,
    referenceId,
    referenceType,
    status: "completed",
    completedAt: new Date(),
  });

  // Update user CRD balance
  const user = await db.select().from(require("../drizzle/schema").users).where(eq(require("../drizzle/schema").users.id, userId)).limit(1);

  if (user[0]) {
    const newBalance = (parseFloat(user[0].crdBalance) || 0) + amount;
    await db
      .update(require("../drizzle/schema").users)
      .set({ crdBalance: newBalance as any })
      .where(eq(require("../drizzle/schema").users.id, userId));
  }
}

export async function getUserCRDBalance(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const user = await db.select().from(require("../drizzle/schema").users).where(eq(require("../drizzle/schema").users.id, userId)).limit(1);

  return user[0]?.crdBalance || 0;
}

export async function getCRDTransactions(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db
    .select()
    .from(crdTransactions)
    .where(eq(crdTransactions.toUserId, userId))
    .orderBy(desc(crdTransactions.createdAt))
    .limit(limit);
}

/**
 * Credential Operations
 */

export async function issueCredential(credentialData: InsertCredential) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.insert(credentials).values(credentialData);
}

export async function getCredentialsByLearner(learnerId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return db.select().from(credentials).where(eq(credentials.learnerId, learnerId)).orderBy(desc(credentials.issuedAt));
}

export async function verifyCredential(blockchainHash: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db
    .select()
    .from(credentials)
    .where(eq(credentials.blockchainHash, blockchainHash))
    .limit(1);

  return result[0];
}
