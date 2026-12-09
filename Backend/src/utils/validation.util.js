import { z } from "zod";
import mongoose from "mongoose";
import ApiError from "./apiError.util.js";

export const emptyStringToUndefined = (value) => {
  if (typeof value === "string" && value.trim() === "") return undefined;
  return value;
};

export const optionalText = (fieldName, max = 120) => z.preprocess(
  emptyStringToUndefined,
  z.string().trim().min(1, `${fieldName} cannot be empty`).max(max, `${fieldName} cannot exceed ${max} characters`).optional()
);

export const requiredText = (fieldName, max = 120) => z.preprocess(
  emptyStringToUndefined,
  z.string({ required_error: `${fieldName} is required` }).trim().min(1, `${fieldName} cannot be empty`).max(max, `${fieldName} cannot exceed ${max} characters`)
);

export const normalizeEnum = (value) => {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" ? undefined : trimmed.replace(/[\s-]+/g, "_").toUpperCase();
  }
  return value;
};

/** Parse string/boolean query parameters ("true"/"false"/"") into an optional boolean. */
export const optionalBooleanSchema = () =>
  z.preprocess((value) => {
    if (typeof value === "string") {
      const lower = value.trim().toLowerCase();
      if (lower === "true") return true;
      if (lower === "false") return false;
      if (lower === "") return undefined;
    }
    return value;
  }, z.boolean().optional());

/** Parse an optional uppercase enum query parameter, treating "" and "ALL" as omitted. */
export const optionalAllableEnumSchema = (values) =>
  z.preprocess((value) => {
    if (typeof value === "string") {
      const upper = value.trim().toUpperCase();
      return upper === "" || upper === "ALL" ? undefined : upper;
    }
    return value;
  }, z.enum(values).optional());

export const objectIdSchema = z.string().refine((value) => mongoose.Types.ObjectId.isValid(value), {
  message: "Invalid ObjectId",
});

export const parseRequestPart = (schema, key) => (req, res, next) => {
  const result = schema.safeParse(req[key]);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => issue.message);
    return next(new ApiError(400, "Validation failed", errors));
  }

  if (key === "query") req.validatedQuery = result.data;
  else if (key === "params") req.validatedParams = result.data;
  else if (key === "body") req.validatedBody = result.data;
  else req[key] = result.data;

  next();
};
