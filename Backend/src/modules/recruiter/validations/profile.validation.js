 import { z } from "zod";

export const updateRecruiterProfileSchema = z.object({
  personalEmail: z
    .string()
    .trim()
    .email("Please enter a valid personal email")
    .optional(),

  contactNumber: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid contact number")
    .optional(),

  whatsappNumber: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Please enter a valid WhatsApp number")
    .optional(),

  linkedinUrl: z
    .string()
    .trim()
    .url("Please enter a valid LinkedIn URL")
    .optional(),
  
  designation: z
    .string()
    .trim()
    .min(2, "Designation is required")
    .max(100, "Designation cannot exceed 100 characters")
    .optional(),

  employeeId: z
    .string()
    .trim()
    .min(1, "Employee ID is required")
    .max(50, "Employee ID cannot exceed 50 characters")
    .optional(),

  joiningDate: z.coerce.date({
    message: "Please enter a valid joining date",
  }).optional(),
});