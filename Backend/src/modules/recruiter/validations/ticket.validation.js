import { z } from "zod";

const normalizeCategory = (val) => {
  if (!val || typeof val !== "string") return "OTHER";
  const cleaned = val
    .trim()
    .toUpperCase()
    .replace(/\s*&\s*/g, "_")
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

  const validCategories = [
    "JOB_POSTING",
    "CANDIDATE_APPLICATIONS",
    "CANDIDATE_SCREENING",
    "PROFILE_VERIFICATION",
    "ACCOUNT_LOGIN",
    "PAYMENT_BILLING",
    "OTHER",
  ];

  return validCategories.includes(cleaned) ? cleaned : "OTHER";
};

export const createTicketSchema = z
  .object({
    category: z.preprocess((val) => normalizeCategory(val), z.string()),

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
  .passthrough()
  .transform((data) => {
    const finalDescription = data.description || data.message || "Support Request";
    return {
      ...data,
      description: finalDescription,
      message: finalDescription,
    };
  });