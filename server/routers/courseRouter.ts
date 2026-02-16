import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { runVettingPipeline } from "../aiVetting";
import {
  createCourse,
  getCourseById,
  getCoursesByCreator,
  getAccreditedCourses,
  getCoursesByField,
  updateCourseStatus,
  updateCourseVettingScores,
  enrollLearner,
  getEnrollment,
  getLearnerEnrollments,
  updateEnrollmentProgress,
  assignReviewers,
  getCourseReviewers,
  submitReview,
  createDegree,
  getDegreeById,
  getInstitutionDegrees,
  getDegreesByField,
  createEnquiry,
  getActiveEnquiries,
  getEnquiriesByField,
  submitProposal,
  getProposalsForEnquiry,
  acceptProposal,
  getUserCRDBalance,
  getCRDTransactions,
  issueCredential,
  getCredentialsByLearner,
  verifyCredential,
} from "../courseDb";

/**
 * Course Creation & Management Router
 */
export const courseRouter = router({
  /**
   * Create a new course
   * Triggers AI vetting pipeline
   */
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(5).max(255),
        description: z.string().min(20),
        field: z.string(),
        subfield: z.string().optional(),
        duration: z.number().min(90).max(180), // 3-6 months in days
        level: z.enum(["foundation", "professional", "specialist"]),
        price: z.number().min(15).max(199),
        learningOutcomes: z.array(z.string()).min(5),
        modules: z.array(z.string()).min(8).max(12),
        practicalActions: z.array(z.string()).min(3),
        assessments: z.array(z.string()).min(3),
        instructorCredentials: z.string(),
        accessibility: z.string(),
        dataPrivacy: z.string(),
        pedagogy: z.string(),
        publicationYear: z.number(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Create course in draft status
      const courseResult = await createCourse({
        creatorId: ctx.user.id,
        title: input.title,
        description: input.description,
        field: input.field,
        subfield: input.subfield,
        duration: input.duration,
        level: input.level,
        price: input.price as any,
        learningOutcomes: JSON.stringify(input.learningOutcomes),
        modules: JSON.stringify(input.modules),
        practicalActions: JSON.stringify(input.practicalActions),
        status: "submitted",
      });

      const courseId = (courseResult as any)[0]?.insertId || (courseResult as any).lastInsertRowid;

      // Run AI vetting pipeline asynchronously
      setImmediate(async () => {
        try {
          const vettingReport = await runVettingPipeline({
            title: input.title,
            description: input.description,
            instructorName: ctx.user.name || "Unknown",
            instructorCredentials: input.instructorCredentials,
            learningOutcomes: input.learningOutcomes,
            modules: input.modules,
            practicalActions: input.practicalActions,
            assessments: input.assessments,
            duration: input.duration,
            accessibility: input.accessibility,
            dataPrivacy: input.dataPrivacy,
            pedagogy: input.pedagogy,
            publicationYear: input.publicationYear,
          });

          // Update course with vetting scores
          await updateCourseVettingScores(courseId, {
            aiVettingScore: vettingReport.overallScore,
            plagiarismScore: vettingReport.plagiarismScore,
            qualityScore: vettingReport.qualityScore,
            fidelityScore: vettingReport.fidelityScore,
            noveltyScore: vettingReport.noveltyScore,
          });

          // Update status based on vetting decision
          const newStatus = vettingReport.decision === "pass" ? "accreditation" : vettingReport.decision === "conditional_pass" ? "vetting" : "rejected";
          await updateCourseStatus(courseId, newStatus);
        } catch (error) {
          console.error("Vetting pipeline error:", error);
          await updateCourseStatus(courseId, "rejected");
        }
      });

      return {
        courseId,
        status: "submitted",
        message: "Course submitted for AI vetting. You will be notified when vetting is complete.",
      };
    }),

  /**
   * Get course details
   */
  getById: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getCourseById(input);
    }),

  /**
   * Get courses by creator
   */
  getByCreator: protectedProcedure
    .query(async ({ ctx }) => {
      return getCoursesByCreator(ctx.user.id);
    }),

  /**
   * Get accredited courses
   */
  getAccredited: publicProcedure
    .query(async () => {
      return getAccreditedCourses();
    }),

  /**
   * Get courses by field
   */
  getByField: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return getCoursesByField(input);
    }),

  /**
   * Enroll in a course
   */
  enroll: protectedProcedure
    .input(
      z.object({
        courseId: z.number(),
        paymentMethod: z.enum(["crd", "usd"]),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const course = await getCourseById(input.courseId);
      if (!course) throw new Error("Course not found");

      // Check if already enrolled
      const existing = await getEnrollment(ctx.user.id, input.courseId);
      if (existing) throw new Error("Already enrolled in this course");

      // Handle payment (simplified - in production would use Stripe/payment processor)
      // For now, just deduct from CRD balance if using CRD
      if (input.paymentMethod === "crd") {
        const balance = await getUserCRDBalance(ctx.user.id);
        const priceInCrd = parseFloat(course.priceInCrd as any) || parseFloat(course.price as any) * 0.6; // Rough conversion
        if (balance < priceInCrd) throw new Error("Insufficient CRD balance");
      }

      // Create enrollment
      const enrollmentResult = await enrollLearner({
        learnerId: ctx.user.id,
        courseId: input.courseId,
        status: "enrolled",
        totalModules: JSON.parse(course.modules || "[]").length,
      });

      return {
        enrollmentId: (enrollmentResult as any)[0]?.insertId || (enrollmentResult as any).lastInsertRowid,
        message: "Successfully enrolled in course",
      };
    }),

  /**
   * Get learner enrollments
   */
  getEnrollments: protectedProcedure
    .query(async ({ ctx }) => {
      return getLearnerEnrollments(ctx.user.id);
    }),

  /**
   * Update enrollment progress
   */
  updateProgress: protectedProcedure
    .input(
      z.object({
        enrollmentId: z.number(),
        progressPercentage: z.number().min(0).max(100),
        completedModules: z.number(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return updateEnrollmentProgress(input.enrollmentId, input.progressPercentage, input.completedModules);
    }),

  /**
   * Get course reviewers
   */
  getReviewers: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getCourseReviewers(input);
    }),

  /**
   * Submit course review
   */
  submitReview: protectedProcedure
    .input(
      z.object({
        courseId: z.number(),
        score: z.number().min(1).max(5),
        reviewContent: z.string().min(100),
        rubricScores: z.record(z.string(), z.number()),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const rubricScores: Record<string, number> = {};
      for (const [key, value] of Object.entries(input.rubricScores)) {
        rubricScores[key] = value as number;
      }
      return submitReview(ctx.user.id, input.courseId, input.score, input.reviewContent, rubricScores);
    }),
});

/**
 * Degree Aggregation Router
 */
export const degreeRouter = router({
  /**
   * Create a new degree program
   */
  create: protectedProcedure
    .input(
      z.object({
        title: z.string().min(5).max(255),
        description: z.string(),
        field: z.string(),
        totalDuration: z.number(),
        requiredCourses: z.array(z.number()),
        learningOutcomes: z.array(z.string()),
        aggregationFee: z.number().min(0).max(10000),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return createDegree({
        institutionId: ctx.user.id,
        title: input.title,
        description: input.description,
        field: input.field,
        totalDuration: input.totalDuration,
        requiredCourses: JSON.stringify(input.requiredCourses),
        learningOutcomes: JSON.stringify(input.learningOutcomes),
        aggregationFee: input.aggregationFee as any,
        status: "draft",
      });
    }),

  /**
   * Get degree by ID
   */
  getById: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getDegreeById(input);
    }),

  /**
   * Get institution's degrees
   */
  getByInstitution: protectedProcedure
    .query(async ({ ctx }) => {
      return getInstitutionDegrees(ctx.user.id);
    }),

  /**
   * Get degrees by field
   */
  getByField: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return getDegreesByField(input);
    }),
});

/**
 * Learner Enquiry & Institutional Proposal Router
 */
export const enquiryRouter = router({
  /**
   * Create a learner enquiry
   */
  create: protectedProcedure
    .input(
      z.object({
        desiredDegree: z.string(),
        field: z.string(),
        background: z.string(),
        geographicPreference: z.string().optional(),
        languagePreference: z.string().optional(),
        budget: z.number().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return createEnquiry({
        learnerId: ctx.user.id,
        ...input,
      });
    }),

  /**
   * Get active enquiries (for institutions)
   */
  getActive: publicProcedure
    .query(async () => {
      return getActiveEnquiries();
    }),

  /**
   * Get enquiries by field
   */
  getByField: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return getEnquiriesByField(input);
    }),

  /**
   * Submit institutional proposal
   */
  submitProposal: protectedProcedure
    .input(
      z.object({
        enquiryId: z.number(),
        degreeId: z.number().optional(),
        proposedCourses: z.array(z.number()),
        gapCourses: z.array(z.string()).optional(),
        aggregationFee: z.number(),
        timeline: z.number(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return submitProposal({
        enquiryId: input.enquiryId,
        institutionId: ctx.user.id,
        degreeId: input.degreeId,
        proposedCourses: JSON.stringify(input.proposedCourses),
        gapCourses: JSON.stringify(input.gapCourses || []),
        aggregationFee: input.aggregationFee,
        timeline: input.timeline,
      });
    }),

  /**
   * Get proposals for an enquiry
   */
  getProposals: publicProcedure
    .input(z.number())
    .query(async ({ input }) => {
      return getProposalsForEnquiry(input);
    }),

  /**
   * Accept a proposal
   */
  acceptProposal: protectedProcedure
    .input(z.number())
    .mutation(async ({ input }) => {
      return acceptProposal(input);
    }),
});

/**
 * CRD Token & Credentials Router
 */
export const credentialRouter = router({
  /**
   * Get user's CRD balance
   */
  getCRDBalance: protectedProcedure
    .query(async ({ ctx }) => {
      return getUserCRDBalance(ctx.user.id);
    }),

  /**
   * Get CRD transaction history
   */
  getCRDHistory: protectedProcedure
    .input(z.number().optional())
    .query(async ({ ctx, input }) => {
      return getCRDTransactions(ctx.user.id, input || 50);
    }),

  /**
   * Get user's credentials
   */
  getCredentials: protectedProcedure
    .query(async ({ ctx }) => {
      return getCredentialsByLearner(ctx.user.id);
    }),

  /**
   * Verify a credential by blockchain hash
   */
  verifyCredential: publicProcedure
    .input(z.string())
    .query(async ({ input }) => {
      return verifyCredential(input);
    }),
});
