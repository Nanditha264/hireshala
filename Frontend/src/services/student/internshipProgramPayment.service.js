
import apiClient from "../../utils/privateApi";

/**
 * Create Razorpay order for the Premium Internship Program.
 * The backend determines the configured program fee.
 */
export const createInternshipProgramPaymentOrder = async () => {
  return apiClient.post(
    "/premium/internship-program/payment/order"
  );
};

/**
 * Verify Razorpay payment for the Premium Internship Program.
 */
export const verifyInternshipProgramPayment = async ({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
}) => {
  if (
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature
  ) {
    throw new Error("Incomplete Razorpay payment information.");
  }

  return apiClient.post(
    "/premium/internship-program/payment/verify",
    {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    }
  );
};

