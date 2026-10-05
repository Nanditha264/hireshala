import { z } from "zod";
import ApiError from "../../../../utils/apiError.util.js";
import { PERIODS } from "../utils/dashboard.utils.js";

const emptyStringToUndefined = (value) => {
  if (typeof value === "string" && value.trim() === "") return undefined;
  return value;
};

const normalizeEnum = (value) => {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" ? undefined : trimmed.replace(/[\s-]+/g, "_").toUpperCase();
  }

  return value;
};

const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format");

/**
 * Shared query schema for every "period based" analytics endpoint
 * (revenue distribution, enrollment analytics).
 */

const periodQuerySchema = z
  .object({
    period: z.preprocess(
      normalizeEnum,
      z.enum(Object.values(PERIODS)).default(PERIODS.THIS_MONTH),
    ),
    startDate: z.preprocess(emptyStringToUndefined, isoDateSchema.optional()),
    endDate: z.preprocess(emptyStringToUndefined, isoDateSchema.optional()),
  })
  .refine(
    (data) => data.period !== PERIODS.CUSTOM || Boolean(data.startDate && data.endDate),
    {
      message: "startDate and endDate are required when period is CUSTOM",
      path: ["startDate"],
    },
  )
  .refine(
    (data) => !(data.startDate && data.endDate) || data.startDate <= data.endDate,
    {
      message: "startDate must be before or equal to endDate",
      path: ["endDate"],
    },
  );

const newUsersQuerySchema = z.object({
  date: z.preprocess(emptyStringToUndefined, isoDateSchema.optional()),
});

const parseQuery = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.query);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => issue.message);
    return next(new ApiError(400, "Validation failed", errors));
  }

  req.validatedQuery = result.data;
  next();
};

export const validatePeriodQuery = parseQuery(periodQuerySchema);
export const validateNewUsersQuery = parseQuery(newUsersQuerySchema);
