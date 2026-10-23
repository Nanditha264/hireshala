import { z } from "zod";
import { INTERNSHIP_PROFILES } from "../models/internshipProgramQuery.model.js";

export const internshipProgramQuerySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(100, "Name cannot exceed 100 characters"),

  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(254, "Email address is too long"),

  phoneNumber: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Please provide a valid 10-digit phone number"),

  whatsappNumber: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Please provide a valid 10-digit WhatsApp number")
    .optional(),

  profile: z
    .string()
    .trim()
    .refine((value) => INTERNSHIP_PROFILES.includes(value), {
      message: "Please select a valid profile",
    }),

  question: z
    .string()
    .trim()
    .min(5, "Question must contain at least 5 characters")
    .max(2000, "Question cannot exceed 2000 characters")
    .optional(),
});