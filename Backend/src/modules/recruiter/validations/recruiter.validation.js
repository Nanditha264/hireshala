// import { z } from "zod";

// export const recruiterSignupSchema = z
//   .object({
//     firstName: z
//       .string()
//       .min(2, "First name must be at least 2 characters")
//       .max(50)
//       .trim(),

//     lastName: z
//       .string()
//       .min(2, "Last name must be at least 2 characters")
//       .max(50)
//       .trim(),

//     companyName: z
//       .string()
//       .min(2, "Company name is required")
//       .max(100)
//       .trim(),

//     email: z
//       .string()
//       .email("Invalid email format")
//       .trim()
//       .toLowerCase(),

//     password: z
//       .string()
//       .min(8, "Password must be at least 8 characters"),

//     confirmPassword: z
//       .string()
//       .min(8),
//   })
//   .refine(
//     (data) => data.password === data.confirmPassword,
//     {
//       message: "Passwords do not match",
//       path: ["confirmPassword"],
//     }
//   );
  