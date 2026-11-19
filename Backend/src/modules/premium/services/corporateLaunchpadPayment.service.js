
import env from "../../../config/env.config.js";
import paymentService from "../../payment/services/payment.service.js";
import paymentRepository from "../../payment/repositories/payment.repository.js";
import {
  PAYMENT_MODULES,
  PAYMENT_STATUSES,
} from "../../payment/models/payment.model.js";
import PricingModel, {
  PRICING_KEYS,
} from "../../admin/content-management/models/pricing-model.model.js";
import { findCandidateByUserId } from "../../candidate/repositories/candidate.repository.js";
import ApiError from "../../../utils/apiError.util.js";

/**
 * Get the Corporate Launchpad price from admin-managed pricing.
 *
 * The frontend never decides the payment amount.
 * No hardcoded fallback price is allowed.
 */
const getCorporateLaunchpadFee = async () => {
  let pricing;

  try {
    pricing = await PricingModel.findOne({
      key: PRICING_KEYS.CAREER_LAUNCHPAD,
    }).lean();
  } catch (error) {
    throw new ApiError(
      503,
      "Corporate Launchpad pricing is temporarily unavailable.",
      "PRICING_UNAVAILABLE"
    );
  }

  if (
    !pricing ||
    !Number.isFinite(Number(pricing.price)) ||
    Number(pricing.price) <= 0
  ) {
    throw new ApiError(
      503,
      "Corporate Launchpad pricing has not been configured by the admin.",
      "PRICING_NOT_CONFIGURED"
    );
  }

  return {
    amount:
      Number(pricing.price) + Number(pricing.registrationCharge || 0),
    currency: pricing.currency || "INR",
  };
};

/**
 * Find a successful Corporate Launchpad payment made by this user.
 */
const findSuccessfulPayment = async (userId) => {
  const candidate = await findCandidateByUserId(userId);

  if (!candidate) {
    return null;
  }

  return paymentRepository.findSuccessfulPayment({
    userId,
    moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD,
    referenceId: candidate._id,
  });
};

/**
 * Get payment information before starting checkout.
 */
const getPaymentQuote = async (userId) => {
  const candidate = await findCandidateByUserId(userId);

  if (!candidate) {
    throw new ApiError(
      404,
      "Candidate profile not found."
    );
  }

  const { amount, currency } =
    await getCorporateLaunchpadFee();

  const existingPayment =
    await paymentRepository.findSuccessfulPayment({
      userId,
      moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD,
      referenceId: candidate._id,
    });

  return {
    paymentRequired: !existingPayment,
    alreadyPaid: Boolean(existingPayment),
    amount,
    currency,
  };
};

/**
 * Create Razorpay order for Corporate Launchpad enrollment.
 */
const createOrder = async (userId) => {
  const candidate = await findCandidateByUserId(userId);

  if (!candidate) {
    throw new ApiError(
      404,
      "Candidate profile not found."
    );
  }

  /*
   * Prevent paying twice for the same Corporate Launchpad.
   */
  const existingPayment =
    await paymentRepository.findSuccessfulPayment({
      userId,
      moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD,
      referenceId: candidate._id,
    });

  if (existingPayment) {
    throw new ApiError(
      409,
      "You have already completed the Corporate Launchpad payment.",
      "ALREADY_PAID"
    );
  }

  const { amount, currency } =
    await getCorporateLaunchpadFee();

  let order;

  try {
    order = await paymentService.createPaymentOrder({
      userId,
      amount,
      currency,
      moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD,
      referenceId: candidate._id,
    });
  } catch (error) {
    const message =
      error?.message ||
      "Could not create payment order.";

    const status = /not configured/i.test(message)
      ? 503
      : 502;

    throw new ApiError(
      status,
      /not configured/i.test(message)
        ? "Online payments are not available right now. Please try again later."
        : "Could not start the payment. Please try again."
    );
  }

  return {
    id: order.id,
    amount: order.amount,
    currency: order.currency,
    amountInRupees: amount,

    /*
     * Razorpay public key.
     * This is safe to expose to the frontend.
     */
    keyId: env.RAZORPAY_KEY_ID,
  };
};

/**
 * Verify Corporate Launchpad Razorpay payment.
 */
const verifyPayment = async (
  userId,
  payload
) => {
  const existing =
    await paymentRepository.findPaymentByOrderId(
      payload.razorpay_order_id
    );

  if (!existing) {
    throw new ApiError(
      404,
      "Payment record not found."
    );
  }

  /*
   * Make sure this order belongs to the Corporate Launchpad.
   */
  if (
    existing.moduleType !==
    PAYMENT_MODULES.CORPORATE_LAUNCHPAD
  ) {
    throw new ApiError(
      400,
      "This payment does not belong to the Corporate Launchpad."
    );
  }

  /*
   * Make sure the payment belongs to the logged-in user.
   */
  if (
    !existing.userId ||
    String(existing.userId) !== String(userId)
  ) {
    throw new ApiError(
      403,
      "This payment does not belong to your account."
    );
  }

  /*
   * Make verification idempotent.
   *
   * If the frontend retries the same successful verification,
   * don't create/update another payment.
   */
  if (
    existing.paymentStatus ===
    PAYMENT_STATUSES.SUCCESS
  ) {
    if (
      existing.razorpayPaymentId ===
      payload.razorpay_payment_id
    ) {
      return {
        paymentStatus: existing.paymentStatus,
        razorpayOrderId:
          existing.razorpayOrderId,
        razorpayPaymentId:
          existing.razorpayPaymentId,
        amount: existing.amount,
        currency: existing.currency,
      };
    }

    throw new ApiError(
      409,
      "This order has already been paid with a different payment."
    );
  }

  let payment;

  try {
    payment =
      await paymentService.verifyPayment(payload);
  } catch (error) {
    const message =
      error?.message ||
      "Payment verification failed.";

    const status = /not configured/i.test(message)
      ? 503
      : 400;

    throw new ApiError(
      status,
      message,
      "PAYMENT_VERIFICATION_FAILED"
    );
  }

  return {
    paymentStatus: payment.paymentStatus,
    razorpayOrderId: payment.razorpayOrderId,
    razorpayPaymentId: payment.razorpayPaymentId,
    amount: payment.amount,
    currency: payment.currency,
  };
};

export default {
  getPaymentQuote,
  createOrder,
  verifyPayment,
  findSuccessfulPayment,
};
