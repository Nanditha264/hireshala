import mongoose from "mongoose";
import { z } from "zod";

import ApiError from "../../../utils/apiError.util.js";
import {
  INTERNSHIP_STATUS,
  INTERNSHIP_WORK_MODES,
  INTERNSHIP_POSTED_BY_TYPES,
} from "../models/internship.model.js";

/* -------------------------------------------------------------------------- */
/*                               Common Schemas                               */
/* -------------------------------------------------------------------------- */

const objectIdSchema = z
  .string()
  .refine(
    (value) => mongoose.Types.ObjectId.isValid(value),
    "Invalid Object Id",
  );

const emptyStringToUndefined = (value) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }

  return value;
};

const normalizeWorkMode = (value) => {
  if (typeof value === "string") {
    const trimmedValue = value.trim().toUpperCase();

    return trimmedValue === "" || trimmedValue === "ALL" ? undefined : trimmedValue;
  }

  return value;
};

const optionalFilterSchema = (fieldName) =>
  z.preprocess(
    emptyStringToUndefined,
    z
      .string()
      .trim()
      .min(1, `${fieldName} cannot be empty`)
      .max(100, `${fieldName} cannot exceed 100 characters`)
      .optional(),
  );

/* -------------------------------------------------------------------------- */
/*                               Params Schema                                */
/* -------------------------------------------------------------------------- */

export const internshipIdParamSchema = z.object({
  id: objectIdSchema,
});

/* -------------------------------------------------------------------------- */
/*                              Base Schema                                   */
/* -------------------------------------------------------------------------- */

const internshipBaseSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters")
      .max(120, "Title cannot exceed 120 characters"),

    companyId: objectIdSchema.optional(),

    recruiterId: objectIdSchema.optional(),

    postedByType: z.enum(Object.values(INTERNSHIP_POSTED_BY_TYPES)).optional(),

    workMode: z.preprocess(
      normalizeWorkMode,
      z.enum(Object.values(INTERNSHIP_WORK_MODES)),
    ),

    numberOfOpenings: z.coerce
      .number()
      .int()
      .min(1, "At least one opening is required"),

    internshipDuration: z
      .string()
      .trim()
      .min(1, "Internship duration is required")
      .max(50),

    department: z.string().trim().min(2, "Department is required").max(100),

    category: z.string().trim().min(2, "Category is required").max(100),

    location: z.string().trim().min(2, "Location is required").max(250),

    applicationDeadline: z.coerce.date(),

    aboutRole: z
      .string()
      .trim()
      .min(20, "About role must be at least 20 characters")
      .max(4000),

    rolesAndResponsibilities: z
      .string()
      .trim()
      .min(20, "Roles and responsibilities must be at least 20 characters")
      .max(4000),

    requirements: z
      .string()
      .trim()
      .min(20, "Requirements must be at least 20 characters")
      .max(4000),

    preferredQualification: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(4000).optional().default(""),
    ),

    eligibility: z
      .string()
      .trim()
      .min(20, "Eligibility must be at least 20 characters")
      .max(4000),

    additionalInfo: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(4000).optional(),
    ),

    skills: z
      .array(z.string().trim().min(1, "Skill cannot be empty"))
      .min(1, "At least one skill is required"),

    internshipType: z
      .string()
      .trim()
      .min(2, "Internship type is required")
      .max(50),

    stipend: z.object({
      min: z.coerce.number().min(0),
      max: z.coerce.number().min(0),
    }),

    perks: z.array(z.string().trim().min(1)).optional(),

    additionalPerks: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(1000).optional(),
    ),

    contactEmail: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().email().or(z.literal("")).optional(),
    ),

    applicationInstructions: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(4000).optional(),
    ),

    postingPlan: z.string().trim().optional(),
    plan: z.string().trim().optional(),

    status: z.enum(Object.values(INTERNSHIP_STATUS)).optional(),
  })
  .passthrough();

/* -------------------------------------------------------------------------- */
/*                               Create Schema                                */
/* -------------------------------------------------------------------------- */

export const createInternshipSchema = z
  .preprocess(
    (data) => {
      if (data && typeof data === "object") {
        // Default status = DRAFT
        if (
          data.status === undefined ||
          data.status === null ||
          data.status === ""
        ) {
          return {
            ...data,
            status: INTERNSHIP_STATUS.DRAFT,
          };
        }

        // Normalize status
        if (typeof data.status === "string") {
          return {
            ...data,
            status: data.status.trim().toUpperCase(),
          };
        }
      }

      return data;
    },

    z.discriminatedUnion("status", [
      // Draft → partial fields allowed
      internshipBaseSchema
        .partial()
        .extend({
          status: z.literal(INTERNSHIP_STATUS.DRAFT),
        })
        .passthrough(),

      // Under_Review → all fields required
      internshipBaseSchema
        .extend({
          status: z.literal(INTERNSHIP_STATUS.UNDER_REVIEW),
        })
        .passthrough(),
    ]),
  )
  .refine(
    (data) => {
      if (!data.stipend) return true;

      const { min, max } = data.stipend;

      if (min === undefined || max === undefined) {
        return true;
      }

      return max >= min;
    },
    {
      path: ["stipend", "max"],
      message:
        "Maximum stipend must be greater than or equal to minimum stipend",
    },
  );
/* -------------------------------------------------------------------------- */
/*                               Public Query                                 */
/* -------------------------------------------------------------------------- */

export const publicInternshipQuerySchema = z
  .object({
    page: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(1).default(1),
    ),

    limit: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(1).max(100).default(10),
    ),

    search: optionalFilterSchema("Search"),

    workMode: z.preprocess(
      normalizeWorkMode,
      z.enum(Object.values(INTERNSHIP_WORK_MODES)).optional(),
    ),

    department: optionalFilterSchema("Department"),

    category: optionalFilterSchema("Category"),
    status: z.preprocess((value) => {
      if (typeof value === "string") {
        const upper = value.trim().toUpperCase();
        return upper === "" || upper === "ALL" ? undefined : upper;
      }
      return value;
    }, z.enum(Object.values(INTERNSHIP_STATUS)).optional()),
  })
  .transform((query) =>
    Object.fromEntries(
      Object.entries(query).filter(([, value]) => value !== undefined),
    ),
  );
/* -------------------------------------------------------------------------- */
/*                               Update Schema                                */
/* -------------------------------------------------------------------------- */

export const updateInternshipSchema = internshipBaseSchema
  .partial()
  .refine(
    (data) => {
      if (!data.stipend) return true;

      const { min, max } = data.stipend;

      if (min === undefined || max === undefined) {
        return true;
      }

      return max >= min;
    },
    {
      path: ["stipend", "max"],
      message: "Maximum stipend must be greater than or equal to minimum stipend",
    },
  )
  .passthrough();

/* -------------------------------------------------------------------------- */
/*                            Validation Middleware                           */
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
/*                               Export Middleware                            */
/* -------------------------------------------------------------------------- */

export const validateCreateInternship = parseRequestPart(
  createInternshipSchema,
  "body",
);
export const validateUpdateInternship = parseRequestPart(
  updateInternshipSchema,
  "body",
);

export const validateInternshipParams = parseRequestPart(
  internshipIdParamSchema,
  "params",
);

export const validatePublicInternshipQuery = parseRequestPart(
  publicInternshipQuerySchema,
  "query",
);
