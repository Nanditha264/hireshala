import ApiError from "../../../../utils/apiError.util.js";
import { z } from "zod";

// schema for expiry date
const expiryDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Expiry date must use YYYY-MM-DD format")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);

    return (
      !Number.isNaN(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }, "Invalid calendar date");

  //schema for create manager
export const createManagerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Full name must contain at least 2 characters")
      .max(100, "Full name cannot exceed 100 characters"),

     email: z
      .string()
      .trim()
      .toLowerCase()
      .pipe(
        z.email({
          error: "Invalid email address",
        })
      ),

    mobileNumber: z
      .string()
      .trim()
      .regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),

    password: z
      .string()
      .min(8, "Password must contain at least 8 characters"),

    confirmPassword: z.string(),

    status: z.enum(["active", "inactive"]),

    expiryDate: expiryDateSchema.nullable().optional().default(null),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );


//validator
export const validateCreateManager = (req, res, next) => {
  const result = createManagerSchema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    return next(
      new ApiError(
        400,
        "Invalid manager details",
        "VALIDATION_ERROR",
        errors
      )
    );
  }

  req.validatedData = result.data;

  next();
};