import { z } from "zod";
import ApiError from "../../../utils/apiError.util.js";

const indianMobile = z
  .string()
  .trim()
  .regex(/^[6-9]\d{9}$/, "Invalid Indian mobile number");

const email = z
  .string()
  .trim()
  .email("Invalid email address")
  .transform((value) => value.toLowerCase());

export const createCollegeEnquirySchema = z
  .object({
    collegeName: z.string().trim().min(2).max(200),
    state: z.string().trim().min(2).max(100),
    city: z.string().trim().min(2).max(100),
    coursesOffered: z
      .array(z.string().trim().min(1).max(100))
      .min(1, "At least one course is required")
      .max(50, "Too many courses provided"),
    collegeEmail: email,
    collegeContactNumber: indianMobile,
    tpoName: z.string().trim().min(2).max(150),
    tpoEmail: email,
    tpoContactNumber: indianMobile,
    coordinatorName: z.string().trim().min(2).max(150),
    coordinatorEmail: email,
    coordinatorContactNumber: indianMobile,
    studentsReadyForPlacement: z.number().int().min(0).max(1000000),
    studentsReadyForInternship: z.number().int().min(0).max(1000000),
    requirements: z
      .array(z.string().trim().min(1).max(200))
      .min(1, "At least one requirement is required")
      .max(50, "Too many requirements provided"),
    additionalRequirements: z.string().trim().max(500).optional().default(""),
  })
  .strict();

export const updateCollegeEnquirySchema = z
  .object({
    status: z
      .enum(["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "CLOSED"])
      .optional(),

    internalNotes: z
      .string()
      .trim()
      .max(2000, "Internal notes cannot exceed 2000 characters")
      .optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required for update",
  );

export const validateUpdateCollegeEnquiry = (req, res, next) => {
  const result = updateCollegeEnquirySchema.safeParse(req.body);

  if (!result.success) {
    return next(
      new ApiError(
        400,
        "Validation failed",
        result.error.issues.map((issue) => issue.message),
      ),
    );
  }

  req.validatedBody = result.data;
  next();
};


export const validateCreateCollegeEnquiry = (req, res, next) => {
  const result = createCollegeEnquirySchema.safeParse(req.body);

  if (!result.success) {
    return next(
      new ApiError(
        400,
        "Validation failed",
        result.error.issues.map((issue) => issue.message),
      ),
    );
  }

  req.validatedBody = result.data;

  next();
};
