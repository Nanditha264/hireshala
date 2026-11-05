import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import ApiError from "../../../utils/apiError.util.js";
import managedPaymentService from "../services/managed-payment.service.js";
import {
  opportunityRefSchema,
  verifyPaymentSchema,
} from "../validations/managed-payment.validation.js";

const parseOrThrow = (schema, data) => {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new ApiError(
      400,
      "Validation Error",
      "VALIDATION_ERROR",
      result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    );
  }
  return result.data;
};

const getQuote = asyncHandler(async (req, res) => {
  const ref = parseOrThrow(opportunityRefSchema, req.query);
  const quote = await managedPaymentService.getPaymentQuote(req.user.id, ref);
  return res.status(200).json(new ApiResponse(200, quote, "Payment quote fetched successfully."));
});

const createOrder = asyncHandler(async (req, res) => {
  const ref = parseOrThrow(opportunityRefSchema, req.body);
  const order = await managedPaymentService.createOrder(req.user.id, ref);
  return res.status(201).json(new ApiResponse(201, order, "Payment order created successfully."));
});

const verifyPayment = asyncHandler(async (req, res) => {
  const payload = parseOrThrow(verifyPaymentSchema, req.body);
  const result = await managedPaymentService.verifyPayment(req.user.id, payload);
  return res.status(200).json(new ApiResponse(200, result, "Payment verified successfully."));
});

export default { getQuote, createOrder, verifyPayment };