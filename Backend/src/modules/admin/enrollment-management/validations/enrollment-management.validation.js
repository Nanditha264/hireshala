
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
});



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

