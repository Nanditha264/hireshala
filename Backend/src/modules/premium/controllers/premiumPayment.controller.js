import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import ApiError from "../../../utils/apiError.util.js";
import paymentService from "../../payment/services/payment.service.js";
import { PAYMENT_MODULES } from "../../payment/models/payment.model.js";

/**
 * POST /api/v1/premium/:opportunityId/pay
 * Creates a Razorpay order for a premium opportunity.
 */
const createPremiumPaymentOrder = asyncHandler(async (req, res) => {
  const { opportunityId } = req.params;
  const userId = req.user?.id ?? null; // allow null for guest flows if needed

  if (!opportunityId) {
    throw new ApiError(400, "Premium opportunity ID is required");
  }

  // Fixed fee for premium opportunity (₹199). Amount is in INR.
  const amount = 199;

  const order = await paymentService.createPaymentOrder({
    userId,
    amount,
    moduleType: PAYMENT_MODULES.PREMIUM_OPPORTUNITY,
    referenceId: opportunityId,
  });

  return res
    .status(201)
    .json(
      new ApiResponse(201, { orderId: order.id, amount: order.amount }, "Order created")
    );
});

export default { createPremiumPaymentOrder };