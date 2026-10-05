import { z } from "zod";

export const loginSchema = z.object({

    email: z
        .string()
        .trim()
        .toLowerCase()
        .email("Invalid email address"),

    password: z
        .string()
        .min(8, "Password must contain at least 8 characters")

});