 import { z } from "zod";


export const changeEmailSchema = z.object({

    newEmail: z
        .string()
        .email("Invalid email format")

});