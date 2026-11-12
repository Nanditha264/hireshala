import mongoose from "mongoose";
import { z } from "zod";
import ApiError from "../../../utils/apiError.util.js";
import { BOOKING_STATUSES } from "../models/career-guidance.model.js";

export const createConsultationSchema = z.object({
  fullName: z.string().trim().min(1).max(100),
  mobileNumber: z.string().trim().min(1).max(30),
  emailAddress: z.string().trim().email().max(254),
  goalsAndChallenges: z.string().trim().min(1).max(500),
});

const consultationIdSchema = z.object({
  id: z.string().optional(),
  consultationId: z.string().optional(),
}).refine(
  ({ id, consultationId }) => {
    const value = id || consultationId;
    return Boolean(value && mongoose.Types.ObjectId.isValid(value));
  },
  { message: "Invalid consultation ID." },
);

const paymentOrderSchema = z.object({
  consultationId: z
    .string()
    .refine((id) => mongoose.Types.ObjectId.isValid(id), "Invalid consultation ID."),
  planId: z
    .string()
    .refine((id) => mongoose.Types.ObjectId.isValid(id), "Invalid plan ID."),
});

const paymentVerificationSchema = z.object({
  razorpay_order_id: z.string().trim().min(1),
  razorpay_payment_id: z.string().trim().min(1),
  razorpay_signature: z.string().trim().min(1),
});

const bookingStatusSchema = z.object({
  bookingStatus: z.enum(Object.values(BOOKING_STATUSES)),
});

const validatePart = (schema, part, assign = false) => (req, _res, next) => {
  const result = schema.safeParse(req[part]);
  if (!result.success) {
    return next(
      new ApiError(400, "Validation failed.", "VALIDATION_ERROR", result.error.issues),
    );
  }
  if (assign) req[part] = result.data;
  next();
};

export const validateCreateConsultation = validatePart(
  createConsultationSchema,
  "body",
  true,
);
export const validateConsultationId = validatePart(consultationIdSchema, "params");
export const validatePaymentOrder = validatePart(
  paymentOrderSchema,
  "body",
  true,
);
export const validatePaymentVerification = validatePart(
  paymentVerificationSchema,
  "body",
  true,
);
export const validateBookingStatus = validatePart(
  bookingStatusSchema,
  "body",
  true,
);
