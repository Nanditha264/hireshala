import { z } from "zod";


// Forgot Password Validation

export const forgotPasswordSchema = z.object({

    email: z
        .string()
        .email("Invalid email format")
        .toLowerCase()
        .trim()

});