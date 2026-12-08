import { z } from "zod";

export const ACCESS_ACTIONS = ["view", "create", "edit", "delete"];

// No `.default([])` here: an omitted permissions list must stay `undefined`
// so the service can fall back to the assigned role's template.
const permissionsSchema = z.array(z.object({
  module: z.string().trim().min(1).max(100),
  actions: z.array(z.enum(ACCESS_ACTIONS)).default([]),
}));

export const createRoleSchema = z.object({
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(300).optional(),
  permissions: permissionsSchema.optional(),
});

export const updateRoleSchema = createRoleSchema.partial().refine((data) => Object.keys(data).length > 0, "At least one field is required");

const subAdminFields = {
  
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().max(254).pipe(z.email()),
  roleId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid role ID"),
  permissions: permissionsSchema.optional(),
  expiryDate: z.coerce.date().nullable().optional(),
  isActive: z.boolean().optional(),
  canExportCsv: z.boolean().optional(),
};

export const createSubAdminSchema = z.object({
  ...subAdminFields,
  password: z.string().min(8).max(128),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, { 
  message: "Passwords do not match", path: ["confirmPassword"] });

export const updateSubAdminSchema = z.object({
  ...subAdminFields,
  password: z.string().min(8).max(128).optional(),
  confirmPassword: z.string().optional(),
}).partial().refine((data) => 
  Object.keys(data).length > 0, "At least one field is required").refine((data) => 
    !data.password || data.password === data.confirmPassword, 
{ message: "Passwords do not match",
   path: ["confirmPassword"] });
