
import { z } from "zod";
import { parseRequestPart } from "../../../../utils/validation.util.js";

const paginationSchema = {
  page: z.union([
    z.number().int().positive(),
    z.string().regex(/^\d+$/).transform(Number)
  ]).optional().default(1),
  limit: z.union([
    z.number().int().positive(),
    z.string().regex(/^\d+$/).transform(Number)
  ]).optional().default(10),
};

export const getEnrollmentsQuerySchema = z.object({
  search: z.string().optional(),
  status: z.union([
    z.enum(["PENDING", "ONGOING", "RUNNING", "COMPLETED", "pending", "ongoing", "running", "completed"]),
    z.string().transform((val) => {
      const normalized = val.trim().toUpperCase();
      if (normalized.includes("ONGOING")) return "ONGOING";
      if (normalized.includes("RUNNING")) return "RUNNING";
      if (normalized.includes("PENDING")) return "PENDING";
      if (normalized.includes("COMPLETED")) return "COMPLETED";
      return normalized;
    })
  ]).optional(),
  ...paginationSchema,
});

const reviewApplicationSchema = z.object({
  reviewStatus: z.enum(["ACCEPTED", "REJECTED"]),
  rejectionReason: z.string().trim().max(500).optional(),
});

export const updateLaunchpadStatusSchema = z.object({
  status: z.enum(["PENDING", "ONGOING", "COMPLETED", "ONBOARDED", "REJECTED"]),
  rejectionReason: z.string().trim().max(500).optional(),
});

export const recordLaunchpadPaymentSchema = z.object({
  amount: z.coerce.number().positive("Amount must be greater than 0."),
  date: z.string().trim().min(1, "Payment date is required."),
  mode: z.string().trim().min(1, "Payment mode is required."),
  account: z.string().trim().min(1, "Payment Received In account is required."),
  verification: z
    .string()
    .trim()
    .min(1, "Verification status is required.")
    .default("Verified — Receipt confirmed"),
  reference: z.string().trim().max(200).optional().default(""),
  remarks: z.string().trim().max(500).optional().default(""),
});

export const updateLaunchpadPaymentSchema = recordLaunchpadPaymentSchema;



export const validateEnrollmentsQuery = parseRequestPart(getEnrollmentsQuerySchema, "query");

export const getRefundsQuerySchema = z.object({
  search: z.string().optional(),
  status: z.union([
    z.enum(["PENDING", "APPROVED", "REJECTED", "pending", "approved", "rejected"]),
    z.string().transform((val) => {
      const normalized = val.trim().toUpperCase();
      if (normalized.includes("PENDING")) return "PENDING";
      if (normalized.includes("APPROVED")) return "APPROVED";
      if (normalized.includes("REJECTED")) return "REJECTED";
      return normalized;
    })
  ]).optional(),
  ...paginationSchema,
});

export const updateRefundStatusSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED", "pending", "approved", "rejected"]).transform((val) => val.toUpperCase()),
});

export const validateRefundsQuery = parseRequestPart(getRefundsQuerySchema, "query");
export const validateRefundStatusUpdate = parseRequestPart(updateRefundStatusSchema, "body");

// New schemas for enrollment create / update (generic placeholders)
const createEnrollmentSchema = z.object({}).passthrough();
const updateEnrollmentSchema = z.object({}).passthrough();
export const validateCreateEnrollment = parseRequestPart(createEnrollmentSchema, "body");
export const validateUpdateEnrollment = parseRequestPart(updateEnrollmentSchema, "body");

export {
  reviewApplicationSchema,
};

