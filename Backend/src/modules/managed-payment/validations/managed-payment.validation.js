import { z } from "zod";
import mongoose from "mongoose";

const objectId = z
  .string()
  .trim()
  .refine((value) => mongoose.Types.ObjectId.isValid(value), "Invalid id");

const opportunityType = z.enum(["JOB", "INTERNSHIP"]);

export const opportunityRefSchema = z.object({
  opportunityType,
  opportunityId: objectId,
});

export const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().trim().min(1),
  razorpay_payment_id: z.string().trim().min(1),
  razorpay_signature: z.string().trim().min(1),
});