import mongoose from "mongoose";
import { z } from "zod";

import ApiError from "../../../utils/apiError.util.js";
import { COMPANY_VERIFICATION_STATUS } from "../models/company.model.js";

/* -------------------------------------------------------------------------- */
/*                               Common Schemas                               */
/* -------------------------------------------------------------------------- */

// Validates MongoDB ObjectId.
const objectIdSchema = z
  .string()
  .refine(
    (value) => mongoose.Types.ObjectId.isValid(value),
    "Invalid Company Id",
  );

// Converts empty string to undefined.
// Useful for optional form fields.
const emptyStringToUndefined = (value) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }

  return value;
};

// Validates optional URL fields.
const optionalUrlSchema = z.preprocess(
  emptyStringToUndefined,
  z.string().trim().url("Invalid URL").optional(),
);

// Used for optional search/filter fields.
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

// Used for:
// Used for:
// GET    /companies/:id
// GET    /companies/admin/:id
// PATCH  /companies/:id
// DELETE /companies/:id
// PATCH  /companies/:id/verify
export const companyIdParamSchema = z.object({
  id: objectIdSchema,
});

/* -------------------------------------------------------------------------- */
/*                              Base Schema                                   */
/* -------------------------------------------------------------------------- */

// Common company fields.
// Recruiter and Admin company creation both use these fields.
const companyBaseSchema = z
  .object({
    organizationName: z
      .string()
      .trim()
      .min(2, "Organization name must be at least 2 characters")
      .max(100, "Organization name cannot exceed 100 characters"),
    industry: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(100).optional().default("Technology"),
    ),
    officialEmail: z
      .string()
      .trim()
      .email("Invalid email format")
      .transform((email) => email.toLowerCase()),

    companyDescription: z.preprocess(
      emptyStringToUndefined,
      z
        .string()
        .trim()
        .max(2000, "Description cannot exceed 2000 characters")
        .optional(),
    ),

    contactNumber: z.preprocess(
      emptyStringToUndefined,
      z.coerce.string().trim().optional(),
    ),

    whatsappNumber: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().optional(),
    ),

    location: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(200).optional().default("India"),
    ),

    headquartersLocation: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(200).optional(),
    ),

    fullAddress: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(500).optional(),
    ),

    registrationNumber: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(100).optional(),
    ),

    cinNumber: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(100).optional(),
    ),

    yearFounded: z.preprocess(
      emptyStringToUndefined,
      z.coerce.string().trim().max(50).optional(),
    ),

    companySize: z.preprocess(
      emptyStringToUndefined,
      z.string().trim().max(50).optional(),
    ),

    linkedin: optionalUrlSchema,

    instagram: optionalUrlSchema,

    twitter: optionalUrlSchema,

    facebook: optionalUrlSchema,

    website: optionalUrlSchema,

    registrationDate: z.coerce.date().optional(),
  })
  .passthrough();

/* -------------------------------------------------------------------------- */
/*                         Recruiter Create Schema                            */
/* -------------------------------------------------------------------------- */

// Recruiter creates their company.
export const createCompanySchema = companyBaseSchema;

/* -------------------------------------------------------------------------- */
/*                           Admin Create Schema                              */
/* -------------------------------------------------------------------------- */

export const adminCreateCompanySchema = companyBaseSchema;

/* -------------------------------------------------------------------------- */
/*                               Update Schema                                */
/* -------------------------------------------------------------------------- */

// PATCH allows partial company updates.
export const updateCompanySchema = companyBaseSchema.partial().passthrough();

/* -------------------------------------------------------------------------- */
/*                              Query Schema                                  */
/* -------------------------------------------------------------------------- */

// Used for Company listing in Admin Dashboard.
//
// Example:
// GET /api/v1/companies?page=1&limit=10&search=google
export const companyQuerySchema = z
  .object({
    page: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(1).default(1),
    ),

    limit: z.preprocess(
      emptyStringToUndefined,
      z.coerce.number().int().min(1).max(50).default(10),
    ),

    search: optionalFilterSchema("Search"),

    verificationStatus: z.preprocess(
      (value) =>
        typeof value === "string" ? value.trim().toUpperCase() : value,
      z.enum(Object.values(COMPANY_VERIFICATION_STATUS)).optional(),
    ),
  })
  .transform((query) =>
    Object.fromEntries(
      Object.entries(query).filter(([, value]) => value !== undefined),
    ),
  );

/* -------------------------------------------------------------------------- */
/*                            Export Query Schema                             */
/* -------------------------------------------------------------------------- */

// Used for:
// GET /api/v1/companies/export
//
// Admin can export companies with optional filters.
export const exportCompanyQuerySchema = z
  .object({
    search: optionalFilterSchema("Search"),

    verificationStatus: z.preprocess(
      (value) =>
        typeof value === "string" ? value.trim().toUpperCase() : value,
      z.enum(Object.values(COMPANY_VERIFICATION_STATUS)).optional(),
    ),
  })
  .transform((query) =>
    Object.fromEntries(
      Object.entries(query).filter(([, value]) => value !== undefined),
    ),
  );

/* -------------------------------------------------------------------------- */
/*                            Import Validation                               */
/* -------------------------------------------------------------------------- */

// Import API receives CSV/Excel file instead of JSON body.
//
// File type, size and file presence should be handled
// by upload middleware.
//
// No Zod body schema is required here.

/* -------------------------------------------------------------------------- */
/*                            Validation Middleware                           */
/* -------------------------------------------------------------------------- */

// Generic middleware used throughout the Company module.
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

// Recruiter creates company.
export const validateCreateCompany = parseRequestPart(
  createCompanySchema,
  "body",
);

// Admin creates company.
export const validateAdminCreateCompany = parseRequestPart(
  adminCreateCompanySchema,
  "body",
);

// Recruiter/Admin updates company.
export const validateUpdateCompany = parseRequestPart(
  updateCompanySchema,
  "body",
);

// Validate company ID.
export const validateCompanyParams = parseRequestPart(
  companyIdParamSchema,
  "params",
);

// Admin company listing.
export const validateCompanyQuery = parseRequestPart(
  companyQuerySchema,
  "query",
);

// Admin company export.
export const validateExportCompanyQuery = parseRequestPart(
  exportCompanyQuerySchema,
  "query",
);

/* -------------------------------------------------------------------------- */
/*                 Update Homepage Visibility Validation                      */
/* -------------------------------------------------------------------------- */

export const updateHomepageVisibilityBodySchema = z.object({
  showOnWebsite: z.boolean({
    required_error: "showOnWebsite is required",
    invalid_type_error: "showOnWebsite must be a boolean",
  }),
});

export const companyVisibilityParamSchema = z
  .object({
    id: objectIdSchema.optional(),
    companyId: objectIdSchema.optional(),
  })
  .refine(
    (data) => Boolean(data.id || data.companyId),
    { message: "Invalid Company Id" },
  );

export const validateUpdateHomepageVisibilityBody = parseRequestPart(
  updateHomepageVisibilityBodySchema,
  "body",
);

export const validateUpdateHomepageVisibilityParams = parseRequestPart(
  companyVisibilityParamSchema,
  "params",
);
