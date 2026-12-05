// TODO: Implement
import mongoose from "mongoose";
import { z } from "zod";

const emptyStringToUndefined = (value) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }
  return value;
};

const COMPANY_NAME_REGEX = /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,&'’"()\-/+:!#]+$/;

const CORPORATE_EMAIL_REGEX =
  /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;

const PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.in",
  "yahoo.in",
  "yahoo.co.uk",
  "ymail.com",
  "rocketmail.com",
  "hotmail.com",
  "hotmail.co.uk",
  "hotmail.in",
  "outlook.com",
  "outlook.in",
  "live.com",
  "live.in",
  "msn.com",
  "aol.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "mail.com",
  "protonmail.com",
  "proton.me",
  "pm.me",
  "zoho.com",
  "zohomail.com",
  "zohomail.in",
  "yandex.com",
  "yandex.ru",
  "rediffmail.com",
  "gmx.com",
  "gmx.net",
  "tutanota.com",
  "tuta.io",
  "fastmail.com",
]);

const isPersonalEmailDomain = (email) => {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return false;
  if (PERSONAL_EMAIL_DOMAINS.has(domain)) return true;
  for (const provider of PERSONAL_EMAIL_DOMAINS) {
    if (domain.endsWith(`.${provider}`)) {
      return true;
    }
  }
  return false;
};

export const recruiterSignupSchema = z
  .object({
    firstName: z
      .string()
      .min(2, "First name must be at least 2 characters")
      .max(50)
      .trim(),

    lastName: z
      .string()
      .min(2, "Last name must be at least 2 characters")
      .max(50)
      .trim(),

    companyName: z
      .string({ error: "Company name is required" })
      .trim()
      .min(1, "Company name is required")
      .max(100, "Company name cannot exceed 100 characters")
      .refine(
        (val) => val.length >= 2 && COMPANY_NAME_REGEX.test(val),
        {
          message: "Please enter a valid company name.",
        }
      ),

    companyId: z.preprocess(
      emptyStringToUndefined,
      z
        .string()
        .trim()
        .refine(
          (val) => !val || mongoose.Types.ObjectId.isValid(val),
          "Invalid Company Id"
        )
        .optional()
        .nullable(),
    ),

    email: z
      .string({ error: "Corporate email address is required" })
      .trim()
      .toLowerCase()
      .min(1, "Corporate email address is required")
      .max(100, "Email address cannot exceed 100 characters")
      .refine(
        (email) =>
          CORPORATE_EMAIL_REGEX.test(email) && !isPersonalEmailDomain(email),
        {
          message: "Please enter a valid corporate email address.",
        }
      ),

    password: z.string().min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
