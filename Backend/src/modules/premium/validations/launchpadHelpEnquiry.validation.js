import { z } from "zod";
import { HELP_ENQUIRY_TOPICS } from "../models/launchpadHelpEnquiry.model.js";

export const createHelpEnquirySchema = z
    .object({
        fullName: z
            .string()
            .trim()
            .min(2, "Full name must contain at least 2 characters")
            .max(100, "Full name cannot exceed 100 characters"),

        mobileNumber: z
            .string()
            .trim()
            .regex(
                /^[6-9]\d{9}$/,
                "Please enter a valid 10-digit Indian mobile number"
            ),

        email: z
            .string()
            .trim()
            .email("Please enter a valid email address")
            .max(254, "Email cannot exceed 254 characters")
            .transform((value) => value.toLowerCase()),

        topic: z.enum(HELP_ENQUIRY_TOPICS, {
            errorMap: () => ({ message: "Please select a valid enquiry topic" }),
        }),

        question: z
            .string()
            .trim()
            .min(5, "Question must contain at least 5 characters")
            .max(2000, "Question cannot exceed 2000 characters"),
    })
    .strict();

export const validateCreateHelpEnquiry = (req, res, next) => {
    const result = createHelpEnquirySchema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: result.error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    }

    req.body = result.data;
    next();
};