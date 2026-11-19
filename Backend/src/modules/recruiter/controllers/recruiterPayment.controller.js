import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import ApiError from "../../../utils/apiError.util.js";
import recruiterPaymentService from "../services/recruiterPayment.service.js";

/**
 * Get payment quote for posting with Starter plan
 * GET /api/v1/recruiter/payment/quote
 */
export const getPaymentQuoteController = asyncHandler(async (req, res) => {
  const { opportunityType, opportunityId } = req.query;

  if (!opportunityId) {
    throw new ApiError(400, "opportunityId is required");
  }

  const quote = await recruiterPaymentService.getPaymentQuote({
    userId: req.user.id,
    opportunityType,
    opportunityId,
  });

  return res.status(200).json(
    new ApiResponse(200, quote, "Payment quote fetched successfully.")
  );
});

/**
 * Create Razorpay payment order for recruiter opportunity post
 * POST /api/v1/recruiter/payment/order
 */
export const createPaymentOrderController = asyncHandler(async (req, res) => {
  const { opportunityType, opportunityId } = req.body;

  if (!opportunityId) {
    throw new ApiError(400, "opportunityId is required");
  }

  const order = await recruiterPaymentService.createPaymentOrder({
    userId: req.user.id,
    opportunityType,
    opportunityId,
  });

  return res.status(200).json(
    new ApiResponse(200, order, "Payment order created successfully.")
  );
});

/**
 * Verify Razorpay payment and publish the recruiter opportunity
 * POST /api/v1/recruiter/payment/verify
 */
export const verifyPaymentController = asyncHandler(async (req, res) => {
  const {
    opportunityType,
    opportunityId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  if (!opportunityId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    throw new ApiError(400, "Missing required payment verification details.");
  }

  const result = await recruiterPaymentService.verifyPayment({
    userId: req.user.id,
    opportunityType,
    opportunityId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  });

  return res.status(200).json(
    new ApiResponse(200, result, "Payment verified and opportunity published.")
  );
});

export default {
  getPaymentQuoteController,
  createPaymentOrderController,
  verifyPaymentController,
};
