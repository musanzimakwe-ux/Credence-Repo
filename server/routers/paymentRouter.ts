import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import {
  processUSDPayment,
  processCRDPayment,
  processDualPayment,
  getPaymentStatus,
  refundPayment,
  createStripeCustomer,
} from "../stripePaymentProcessor";
import { getDb } from "../db";
import { crdTransactions } from "../../drizzle/schema";

export const paymentRouter = router({
  /**
   * Process USD payment for course enrollment
   */
  processUSDPayment: protectedProcedure
    .input(
      z.object({
        courseId: z.number(),
        amount: z.number().min(1),
        courseTitle: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await processUSDPayment({
        userId: String(ctx.user.id),
        courseId: String(input.courseId),
        amount: Math.round(input.amount * 100), // Convert to cents
        currency: "usd",
        paymentMethod: "card",
        email: ctx.user.email || "",
        courseTitle: input.courseTitle,
      });

      if (result.success) {
        // Record transaction in database
        const db = await getDb();
        if (db) {
          await db.insert(crdTransactions).values({
            toUserId: ctx.user.id,
            transactionType: "course_purchase",
            amount: "0",
            referenceId: input.courseId,
            referenceType: "course",
            description: `USD payment for ${input.courseTitle}`,
            status: "completed",
            blockchainHash: result.paymentId,
          });
        }
      }

      return result;
    }),

  /**
   * Process CRD payment for course enrollment
   */
  processCRDPayment: protectedProcedure
    .input(
      z.object({
        courseId: z.number(),
        crdAmount: z.number().min(1),
        courseTitle: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await processCRDPayment({
        userId: String(ctx.user.id),
        courseId: String(input.courseId),
        amount: 0,
        currency: "usd",
        paymentMethod: "crd_token",
        crdAmount: input.crdAmount,
        email: ctx.user.email || "",
        courseTitle: input.courseTitle,
      });

      if (result.success) {
        // Record transaction in database
        const db = await getDb();
        if (db) {
          await db.insert(crdTransactions).values({
            toUserId: ctx.user.id,
            transactionType: "course_purchase",
            amount: String(input.crdAmount),
            referenceId: input.courseId,
            referenceType: "course",
            description: `CRD payment for ${input.courseTitle}`,
            status: "completed",
            blockchainHash: result.paymentId,
          });
        }
      }

      return result;
    }),

  /**
   * Process dual payment (USD + CRD)
   */
  processDualPayment: protectedProcedure
    .input(
      z.object({
        courseId: z.number(),
        usdAmount: z.number().min(0),
        crdAmount: z.number().min(0),
        courseTitle: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await processDualPayment({
        userId: String(ctx.user.id),
        courseId: String(input.courseId),
        amount: Math.round(input.usdAmount * 100), // Convert to cents
        currency: "usd",
        paymentMethod: "card",
        crdAmount: input.crdAmount,
        email: ctx.user.email || "",
        courseTitle: input.courseTitle,
      });

      if (result.success) {
        // Record transaction in database
        const db = await getDb();
        if (db) {
          await db.insert(crdTransactions).values({
            toUserId: ctx.user.id,
            transactionType: "course_purchase",
            amount: String(input.crdAmount),
            referenceId: input.courseId,
            referenceType: "course",
            description: `Dual payment (USD + CRD) for ${input.courseTitle}`,
            status: "completed",
            blockchainHash: result.paymentId,
          });
        }
      }

      return result;
    }),

  /**
   * Get payment status
   */
  getPaymentStatus: protectedProcedure
    .input(z.object({ paymentId: z.string() }))
    .query(async ({ input }) => {
      const status = await getPaymentStatus(input.paymentId);
      return { paymentId: input.paymentId, status };
    }),

  /**
   * Refund payment
   */
  refundPayment: protectedProcedure
    .input(z.object({ paymentId: z.string() }))
    .mutation(async ({ input }) => {
      const success = await refundPayment(input.paymentId);
      return { success };
    }),

  /**
   * Create Stripe customer for user
   */
  createStripeCustomer: protectedProcedure.mutation(async ({ ctx }) => {
    try {
      const customerId = await createStripeCustomer(
        String(ctx.user.id),
        ctx.user.email || "",
        ctx.user.name || undefined
      );
      return { success: true, customerId };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }),
});
