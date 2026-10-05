import { z } from "zod";
export const verifyResetOtpSchema = z.object({

    email:z
        .string()
        .email(),

    otp:z
        .string()
        .length(6)

});