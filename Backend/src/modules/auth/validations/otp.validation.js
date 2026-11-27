import { z } from "zod";

export const sendOtpSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email({ error: "Please provide a valid email address." }))
    .optional(),

  phone: z
    .string()
    .trim()
    .regex(/^\+?[1-9]\d{1,14}$/, "Please provide a valid mobile number.")
    .optional(),

  purpose: z.enum(
    [
      "REGISTER",
      "LOGIN",
      "FORGOT_PASSWORD",
      "CHANGE_EMAIL_CURRENT",
      "CHANGE_EMAIL",
      "PHONE_VERIFICATION",
    ],
    {
      errorMap: () => ({
        message: "Invalid OTP purpose.",
      }),
    }
  ),
}).refine(
  (data) => !!data.email || !!data.phone,
  {
    message: "Provide at least one of email or phone.",
    path: ["email"],
  }
).refine(
  (data) =>
    !["CHANGE_EMAIL_CURRENT", "CHANGE_EMAIL"].includes(data.purpose) ||
    !!data.email,
  {
    message: "Email is required for email change verification.",
    path: ["email"],
  }
);
