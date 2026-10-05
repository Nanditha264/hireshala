import { z } from "zod";

export const adminSignupSchema = z.object({
    organizationName: z
        .string()
        .min(2, "Organization name must be at least 2 characters")
        .max(100)
        .trim(),
    officialBusinessEmail: z
        .string()
        .email("Invalid business email format")
        .trim()
        .toLowerCase(),
    companyWebsite: z
        .string()
        .trim()
        .optional()
        .or(z.literal("")),
    country: z
        .string()
        .min(2, "Country is required")
        .trim(),
    stateProvince: z
        .string()
        .min(2, "State / Province is required")
        .trim(),
    fullName: z
        .string()
        .min(2, "Full name must be at least 2 characters")
        .max(100)
        .trim(),
    designation: z
        .string()
        .min(2, "Designation is required")
        .trim(),
    phone: z
        .string()
        .trim()
        .regex(/^\+?[1-9]\d{1,14}$/, "Please provide a valid mobile number."),
    email: z
        .string()
        .email("Invalid admin email format")
        .trim()
        .toLowerCase(),
    password: z
        .string()
        .min(8, "Password must be at least 8 characters"),
    confirmPassword: z
        .string(),
}).refine(
    (data) => data.password === data.confirmPassword,
    {
        message: "Passwords do not match",
        path: ["confirmPassword"]
    }
);
