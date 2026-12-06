import { z } from "zod";
import {
  emptyStringToUndefined,
  objectIdSchema,
  parseRequestPart,
} from "../../../utils/validation.util.js";

const text = (label, max) =>
  z.string({ invalid_type_error: `${label} must be text` }).trim().max(max, `${label} cannot exceed ${max} characters`);

const nameField = z.preprocess(
  (value) => (typeof value === "string" ? value : value),
  text("Profile name", 150).min(1, "Profile name is required")
);

const createSchema = z.object({
  profileName: nameField,
  locationAndWorkmode: text("Location & workmode", 400).optional().default(""),
  description: text("Description", 1000).optional().default(""),
});

const updateSchema = z
  .object({
    profileName: text("Profile name", 150).min(1, "Profile name cannot be empty").optional(),
    locationAndWorkmode: text("Location & workmode", 400).optional(),
    description: text("Description", 1000).optional(),
    isActive: z.boolean({ invalid_type_error: "isActive must be true or false" }).optional(),
  })
  .refine((body) => Object.keys(body).length > 0, { message: "Nothing to update" });

const paramsSchema = z.object({ profileId: objectIdSchema });

const querySchema = z.object({
  search: z.preprocess(emptyStringToUndefined, z.string().trim().max(100).optional()),
  status: z.preprocess(emptyStringToUndefined, z.enum(["all", "active", "inactive"]).default("all")),
});

export const validateCreateInternshipProfile = parseRequestPart(createSchema, "body");
export const validateUpdateInternshipProfile = parseRequestPart(updateSchema, "body");
export const validateInternshipProfileParams = parseRequestPart(paramsSchema, "params");
export const validateInternshipProfileQuery = parseRequestPart(querySchema, "query");
