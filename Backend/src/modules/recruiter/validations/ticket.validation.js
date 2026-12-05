import { z } from "zod";

const validCategories = [
  "JOB_POSTING",
  "CANDIDATE_APPLICATIONS",
  "CANDIDATE_SCREENING",
  "PROFILE_VERIFICATION",
  "ACCOUNT_LOGIN",
  "PAYMENT_BILLING",
  "OTHER",
];

const normalizeCategory = (val) => {
  if (!val || typeof val !== "string") return val;
  let cleaned = val
    .trim()
    .toUpperCase()
    .replaceAll("&", "_")
    .replace(/[^A-Z0-9]+/g, "_");

  while (cleaned.startsWith("_")) {
    cleaned = cleaned.slice(1);
  }
  while (cleaned.endsWith("_")) {
    cleaned = cleaned.slice(0, -1);
  }

  return cleaned;
};

export const createTicketSchema = z
  .object({
    category: z.preprocess(
      (val) => normalizeCategory(val),
      z.enum(validCategories, { message: "Invalid ticket category" }),
    ),

    subject: z
      .string()
      .trim()
      .min(3, "Subject must be at least 3 characters")
      .max(150, "Subject cannot exceed 150 characters"),

    description: z
      .string()
      .trim()
      .min(5, "Description must be at least 5 characters")
      .max(2000, "Description cannot exceed 2000 characters")
      .optional(),

    message: z
      .string()
      .trim()
      .min(5, "Message must be at least 5 characters")
      .max(2000, "Message cannot exceed 2000 characters")
      .optional(),
  })
  .refine((data) => Boolean(data.description || data.message), {
    message: "Description or message is required",
    path: ["description"],
  })
  .transform((data) => {
    const finalDescription = data.description || data.message || "Support Request";
    return {
      ...data,
      description: finalDescription,
      message: finalDescription,
    };
  });