import { z } from "zod";
import { PAYMENT_MODULES } from "../../../payment/models/payment.model.js";

const parseRequestPart = (schema, key) => (req, res, next) => {
  try {
    const result = schema.parse(req[key]);
    if (req[key] && typeof req[key] === "object") {
      Object.assign(req[key], result);
    } else {
      req[key] = result;
    }
    next();
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: error.errors || error.issues,
    });
  }
};

export const getPaymentsQuerySchema = z.object({
  search: z.string().optional(),
  status: z
    .enum([
      "ALL",
      "All Payments",
      "SUCCESS",
      "FAILED",
      "PENDING",
      "Success",
      "Failed",
      "Pending",
      "Payment Done",
      "success",
      "failed",
      "pending",
    ])
    .optional(),
  service: z.string().optional(),
  moduleType: z.enum(Object.values(PAYMENT_MODULES)).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  page: z
    .union([
      z.number().int().positive(),
      z.string().regex(/^\d+$/).transform(Number),
    ])
    .optional()
    .default(1),
  limit: z
    .union([
      z.number().int().positive().max(200),
      z.string().regex(/^\d+$/).transform(Number).pipe(z.number().int().positive().max(200)),
    ])
    .optional()
    .default(10),
});

export const getPaymentByIdParamsSchema = z.object({
  id: z
    .string()
    .regex(
      /^(?:[0-9a-fA-F]{24}|lp_[0-9a-fA-F]{24}_[0-9a-fA-F]{24})$/,
      "Invalid Payment ID format"
    ),
});

export const validatePaymentsQuery = parseRequestPart(getPaymentsQuerySchema, "query");
export const validatePaymentByIdParams = parseRequestPart(getPaymentByIdParamsSchema, "params");
