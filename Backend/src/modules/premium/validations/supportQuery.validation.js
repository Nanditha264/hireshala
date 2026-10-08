import { z } from "zod";
import { SUPPORT_QUERY_SUBJECTS } from "../models/supportQuery.model.js";

export const createSupportQuerySchema = z.object({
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

  subject: z.enum(SUPPORT_QUERY_SUBJECTS, {
    message: "Please select a valid query subject",
  }),

  query: z
    .string()
    .trim()
    .min(5, "Query must contain at least 5 characters")
    .max(2000, "Query cannot exceed 2000 characters"),
});