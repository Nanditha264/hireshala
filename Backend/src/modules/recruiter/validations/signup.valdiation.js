// TODO: Implement
import mongoose from "mongoose";
import { z } from "zod";

const emptyStringToUndefined = (value) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }
  return value;
};

export const recruiterSignupSchema = z
  .object({
    firstName: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(50)
      .trim(),

    lastName: z
      .string()
      .min(2, "Last name must be at least 2 characters")
      .max(50)
      .trim(),

    companyName: z.string().min(2, "Company name is required").max(100).trim(),

    companyId: z.preprocess(
      emptyStringToUndefined,
      z
        .string()
        .trim()
        .refine(
          (val) => !val || mongoose.Types.ObjectId.isValid(val),
          "Invalid Company Id"
        )
        .optional()
        .nullable(),
    ),

    email: z
      .string()
      .email("Invalid email format")
      .refine(
        (email) => {
          // TODO: Remove @gmail.com from allowed list before production
          const personalEmailProviders = [
            // "@gmail.com", // Allowed for testing
            "@yahoo.com",
            "@hotmail.com",
            "@outlook.com",
            "@live.com",
            "@aol.com",
            "@icloud.com",
            "@mail.com",
            "@protonmail.com",
            "@zoho.com",
          ];
          const lowerEmail = email.toLowerCase();
          return !personalEmailProviders.some((provider) =>
            lowerEmail.endsWith(provider)
          );
        },
        {
          message:
            "Please enter your corporate/work email address (e.g. name@company.com)",
        }
      )
      .trim()
      .toLowerCase(),

    password: z.string().min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
