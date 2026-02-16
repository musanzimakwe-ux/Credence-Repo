/**
 * Mock Payment Processor (Placeholder)
 * 
 * This is a proof-of-concept placeholder for payment processing.
 * Real Stripe integration will be implemented in Phase 2.
 * 
 * For now, all payment requests return successful mock responses.
 */

export interface PaymentRequest {
  userId: string;
  courseId: string;
  amount: number; // in USD cents
  currency: "usd";
  paymentMethod: "card" | "crd_token";
  crdAmount?: number; // if paying with CRD
  email: string;
  courseTitle: string;
}

export interface PaymentResult {
  success: boolean;
  paymentId: string;
  status: "pending" | "completed" | "failed";
  amount: number;
  currency: string;
  timestamp: Date;
  error?: string;
}

/**
 * Process USD payment via Stripe (Mock)
 */
export async function processUSDPayment(
  request: PaymentRequest
): Promise<PaymentResult> {
  try {
    // Mock payment processing
    const paymentId = `mock_usd_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return {
      success: true,
      paymentId: paymentId,
      status: "completed",
      amount: request.amount,
      currency: request.currency,
      timestamp: new Date(),
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      paymentId: "",
      status: "failed",
      amount: request.amount,
      currency: request.currency,
      timestamp: new Date(),
      error: errorMessage,
    };
  }
}

/**
 * Process CRD token payment (Mock)
 */
export async function processCRDPayment(
  request: PaymentRequest
): Promise<PaymentResult> {
  try {
    if (!request.crdAmount) {
      throw new Error("CRD amount is required for CRD payment");
    }

    const paymentId = `mock_crd_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return {
      success: true,
      paymentId: paymentId,
      status: "completed",
      amount: request.crdAmount,
      currency: "CRD",
      timestamp: new Date(),
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      paymentId: "",
      status: "failed",
      amount: request.crdAmount || 0,
      currency: "CRD",
      timestamp: new Date(),
      error: errorMessage,
    };
  }
}

/**
 * Process dual payment (USD + CRD) (Mock)
 */
export async function processDualPayment(
  request: PaymentRequest & { crdAmount: number }
): Promise<PaymentResult> {
  try {
    const usdAmount = request.amount;
    const crdAmount = request.crdAmount;

    // Process USD payment
    const usdPayment = await processUSDPayment({
      ...request,
      amount: usdAmount,
    });

    if (!usdPayment.success) {
      return usdPayment;
    }

    // Process CRD payment
    const crdPayment = await processCRDPayment({
      ...request,
      crdAmount: crdAmount,
    });

    if (!crdPayment.success) {
      return crdPayment;
    }

    // Both payments successful
    return {
      success: true,
      paymentId: `mock_dual_${usdPayment.paymentId}_${crdPayment.paymentId}`,
      status: "completed",
      amount: usdAmount + crdAmount,
      currency: "USD+CRD",
      timestamp: new Date(),
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      paymentId: "",
      status: "failed",
      amount: request.amount + request.crdAmount,
      currency: "USD+CRD",
      timestamp: new Date(),
      error: errorMessage,
    };
  }
}

/**
 * Get payment intent status (Mock)
 */
export async function getPaymentStatus(paymentId: string): Promise<string> {
  try {
    // Mock status retrieval
    return "completed";
  } catch (error) {
    console.error("Error retrieving payment status:", error);
    return "unknown";
  }
}

/**
 * Refund payment (Mock)
 */
export async function refundPayment(paymentId: string): Promise<boolean> {
  try {
    // Mock refund processing
    return true;
  } catch (error) {
    console.error("Error refunding payment:", error);
    return false;
  }
}

/**
 * Create Stripe customer (Mock)
 */
export async function createStripeCustomer(
  userId: string,
  email: string,
  name?: string
): Promise<string> {
  try {
    // Mock customer creation
    return `mock_customer_${userId}`;
  } catch (error) {
    console.error("Error creating Stripe customer:", error);
    throw error;
  }
}

/**
 * Create payment method (Mock)
 */
export async function createPaymentMethod(
  customerId: string,
  cardToken: string
): Promise<string> {
  try {
    // Mock payment method creation
    return `mock_pm_${customerId}`;
  } catch (error) {
    console.error("Error creating payment method:", error);
    throw error;
  }
}

export default {
  processUSDPayment,
  processCRDPayment,
  processDualPayment,
  getPaymentStatus,
  refundPayment,
  createStripeCustomer,
  createPaymentMethod,
};
