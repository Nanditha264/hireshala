import { z } from "zod";

export const createTicketSchema = z.object({
    category: z.enum(
        [
            "JOB_POSTING",
            "CANDIDATE_SCREENING",
            "PROFILE_VERIFICATION",
            "OTHER",
        ],
        {
            error: "Please select a valid ticket category",
        }
    ),

    subject: z
        .string()
        .trim()
        .min(5, "Subject must be at least 5 characters")
        .max(150, "Subject cannot exceed 150 characters"),

    description: z
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters")
        .max(2000, "Description cannot exceed 2000 characters"),
});