import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import ApiError from "../../../utils/apiError.util.js";

import corporateLaunchpadPaymentService from "../services/corporateLaunchpadPayment.service.js";

const getQuote = asyncHandler(async (req, res) => {
  const quote =
    await corporateLaunchpadPaymentService.getPaymentQuote(
      req.user.id
    );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        quote,
        "Corporate Launchpad payment quote fetched successfully."
      )
    );
});

const createOrder = asyncHandler(async (req, res) => {
  const order =
    await corporateLaunchpadPaymentService.createOrder(
      req.user.id,
      req.body
    );

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        order,
        "Corporate Launchpad payment order created successfully."
      )
    );
});

const verifyPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body || {};

  if (
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature
  ) {
    throw new ApiError(
      400,
      "razorpay_order_id, razorpay_payment_id and razorpay_signature are required."
    );
  }

  const result =
    await corporateLaunchpadPaymentService.verifyPayment(
      req.user.id,
      {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      }
    );

  return res
    .status(200)
    .json(
      new ApiResponse(
        200,
        result,
        "Corporate Launchpad payment verified successfully."
      )
    );
});

export default {
  getQuote,
  createOrder,
  verifyPayment,
};
