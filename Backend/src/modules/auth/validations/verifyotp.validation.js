import { z } from "zod";


export const verifyOtpSchema = z.object({

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Invalid email format")
        .optional(),

    phone: z
        .string()
        .trim()
        .regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone format")
        .optional(),


    otp: z
        .string()
        .length(6, "OTP must be 6 digits")
        .regex(/^\d+$/, "OTP must contain only numbers"),


    purpose: z
        .enum([
            "REGISTER",
            "LOGIN",
            "FORGOT_PASSWORD",
            "CHANGE_EMAIL",
            "PHONE_VERIFICATION"
        ])

}).refine(
    (data) => !!data.email || !!data.phone,
    {
        message: "Provide at least one of email or phone.",
        path: ["email"],
    }
);
