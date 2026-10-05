import { z } from "zod";


export const resetPasswordSchema = z.object({

    email: z
        .string()
        .email("Invalid email format"),


    newPassword: z
        .string()
        .min(8, "Password must contain minimum 8 characters"),


    confirmPassword: z
        .string()

}).refine(
    (data)=> data.newPassword === data.confirmPassword,
    {
        message:"Passwords do not match",
        path:["confirmPassword"]
    }
);