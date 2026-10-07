import { z } from "zod";

import ApiError from "../../../utils/apiError.util.js";

import { MANAGED_HIRING_STATUS } from "../models/managed-hiring.model.js";

/* -------------------------------------------------------------------------- */
/*                           Common Schemas                                   */
/* -------------------------------------------------------------------------- */

const emptyStringToUndefined = (value) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }

  return value;
};

/* -------------------------------------------------------------------------- */
/*                            Base Schema                                     */
/* -------------------------------------------------------------------------- */

const managedHiringBaseSchema = z
  .object({
    /* -------------------------- Company Details -------------------------- */

    companyName: z
      .string()
      .trim()
      .min(2, "Company name must be at least 2 characters")
      .max(100, "Company name cannot exceed 100 characters"),

    contactPersonName: z
      .string()
      .trim()
      .min(2, "Contact person name must be at least 2 characters")
      .max(100, "Contact person name cannot exceed 100 characters"),

    workEmail: z
      .string()
      .trim()
      .email("Invalid work email")
      .max(150, "Work email cannot exceed 150 characters"),

    phoneNumber: z
      .string()
      .trim()
      .min(10, "Invalid phone number")
      .max(15, "Invalid phone number"),

    companyWebsite: z.string().trim().url("Invalid company website"),

    companyAddress: z
      .string()
      .trim()
      .min(2, "Company address is required")
      .max(300, "Company address cannot exceed 300 characters"),

    country: z
      .string()
      .trim()
      .min(2, "Country is required")
      .max(100, "Country cannot exceed 100 characters"),

    /* ------------------------ Hiring Requirements ------------------------ */

    jobRole: z
      .string()
      .trim()
      .min(2, "Job role is required")
      .max(150, "Job role cannot exceed 150 characters"),

    hiringType: z.string().trim().min(1, "Hiring type is required").max(50),

    candidateType: z
      .string()
      .trim()
      .min(1, "Candidate type is required")
      .max(50),

    numberOfOpenings: z.coerce
      .number()
      .int()
      .min(1, "At least one opening is required"),

    jobLocation: z.string().trim().min(1, "Job location is required").max(150),

    experienceRequired: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(100).optional(),
    ),

    salaryRange: z
      .string()
      .trim()
      .min(1, "Salary / stipend range is required")
      .max(100),

    expectedHiringTimeline: z
      .string()
      .trim()
      .min(1, "Expected hiring timeline is required")
      .max(100),

    hiringRequirement: z
      .string()
      .trim()
      .min(
        20,
        "Hiring requirement / job details must be at least 20 characters",
      )
      .max(5000, "Hiring requirement cannot exceed 5000 characters"),

    /* -------------------------- Internal Fields -------------------------- */

    status: z.enum(Object.values(MANAGED_HIRING_STATUS)).optional(),
  })
  .strict();

/* -------------------------------------------------------------------------- */
/*                              Create Schema                                 */
/* -------------------------------------------------------------------------- */

export const createManagedHiringSchema = z.preprocess(
  (data) => {
    if (data && typeof data === "object") {
      return {
        ...data,
        // Public managed hiring request always starts as NEW
        status: MANAGED_HIRING_STATUS.NEW,
      };
    }

    return data;
  },

  managedHiringBaseSchema
    .extend({
      status: z.literal(MANAGED_HIRING_STATUS.NEW),
    })
    .strict(),
);

/* -------------------------------------------------------------------------- */
/*                         Validation Middleware                              */
/* -------------------------------------------------------------------------- */

const parseRequestPart = (schema, key) => (req, res, next) => {
  const result = schema.safeParse(req[key]);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => issue.message);

    return next(new ApiError(400, "Validation failed", errors));
  }

  switch (key) {
    case "body":
      req.validatedBody = result.data;
      break;

    case "params":
      req.validatedParams = result.data;
      break;

    case "query":
      req.validatedQuery = result.data;
      break;

    default:
      req[key] = result.data;
  }

  next();
};

/* -------------------------------------------------------------------------- */
/*                           Export Middleware                                */
/* -------------------------------------------------------------------------- */

export const validateCreateManagedHiring = parseRequestPart(
  createManagedHiringSchema,
  "body",
);
