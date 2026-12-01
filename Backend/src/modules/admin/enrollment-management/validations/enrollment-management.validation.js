
import { z } from "zod";
import { parseRequestPart, emptyStringToUndefined } from "../../../../utils/validation.util.js";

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

export const ENROLLMENT_STATUSES = [
  "PENDING",
  "SELECTED",
  "REFUND",
  "ONGOING",
  "RUNNING",
  "COMPLETED",
];

export const dateStringSchema = z.preprocess(
  emptyStringToUndefined,
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
    .refine(
      (val) => {
        const [y, m, d] = val.split("-").map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d));
        return (
          dt.getUTCFullYear() === y &&
          dt.getUTCMonth() === m - 1 &&
          dt.getUTCDate() === d
        );
      },
      { message: "Date must be a valid calendar date" }
    )
    .optional()
);

export const getEnrollmentsQuerySchema = z.object({
  search: z.string().optional(),
  status: z
    .string()
    .transform((val) => {
      const normalized = val.trim().toUpperCase();
      if (normalized.includes("SELECTED")) return "SELECTED";
      if (normalized.includes("REFUND")) return "REFUND";
      if (normalized.includes("ONGOING")) return "ONGOING";
      if (normalized.includes("RUNNING")) return "RUNNING";
      if (normalized.includes("PENDING")) return "PENDING";
      if (normalized.includes("COMPLETED")) return "COMPLETED";
      return normalized;
    })
    .refine((val) => ENROLLMENT_STATUSES.includes(val), {
      message: "Invalid enrollment status",
    })
    .optional(),
  startDate: dateStringSchema,
  endDate: dateStringSchema,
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

// Schema for updating enrollment status
export const updateEnrollmentStatusSchema = z.object({
  status: z.enum([
    "PENDING",
    "SELECTED",
    "REFUND",
    "ONGOING",
    "RUNNING",
    "COMPLETED",
    "pending",
    "selected",
    "refund",
    "ongoing",
    "running",
    "completed",
  ]).transform((val) => val.toUpperCase()),
});
export const validateUpdateEnrollmentStatus = parseRequestPart(updateEnrollmentStatusSchema, "body");

// Schema for enrollment reconciliation
export const reconcileEnrollmentsQuerySchema = z.object({
  dryRun: z
    .union([
      z.boolean(),
      z.string().refine(
        (val) => {
          const lower = val.trim().toLowerCase();
          return lower === "true" || lower === "false";
        },
        {
          message: "dryRun must be a boolean ('true' or 'false')",
        }
      ).transform((val) => val.trim().toLowerCase() === "true"),
    ])
    .optional()
    .default(false),
  batchSize: z
    .union([
      z.number().int().min(1, "batchSize must be at least 1").max(1000, "batchSize cannot exceed 1000"),
      z.string().regex(/^\d+$/, "batchSize must be a valid positive integer").transform(Number),
    ])
    .optional()
    .default(100),
});
export const validateReconcileQuery = parseRequestPart(reconcileEnrollmentsQuerySchema, "query");

// Legacy placeholders for backward compatibility
const createEnrollmentSchema = z.object({}).passthrough();
const updateEnrollmentSchema = z.object({}).passthrough();
export const validateCreateEnrollment = parseRequestPart(createEnrollmentSchema, "body");
export const validateUpdateEnrollment = parseRequestPart(updateEnrollmentSchema, "body");

export {
  reviewApplicationSchema,
};

