import { z } from "zod";


export const changePasswordSchema = z.object({

    currentPassword: z
        .string()
        .min(8, "Current password must be minimum 8 characters"),


    newPassword: z
        .string()
        .min(8, "New password must be minimum 8 characters"),


    confirmPassword: z
        .string()
        .min(8, "Confirm password must be minimum 8 characters")

});