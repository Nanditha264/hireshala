import { z } from "zod";
import ApiError from "../../../utils/apiError.util.js";

export const updateEmailPreferencesSchema = z
  .object({
    jobsAndInternships: z.boolean().optional(),
    applicationAndProfileUpdates: z.boolean().optional(),
    professionalAndGuidanceContent: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one email preference is required.",
  });

export const validateEmailPreferencesBody = (req, res, next) => {
  const result = updateEmailPreferencesSchema.safeParse(req.body);

  if (!result.success) {
    return next(
      new ApiError(
        400,
        "Validation failed",
        result.error.issues.map((issue) => issue.message),
      ),
    );
  }

  req.validatedBody = result.data;
  next();
};
