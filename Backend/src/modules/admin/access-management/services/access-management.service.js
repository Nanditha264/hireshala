import ApiError from "../../../../utils/apiError.util.js";
import { ROLES } from "../../../../constants/roles.constant.js";
import * as repository from "../repositories/access-management.repository.js";
import Session from "../../settings/models/session.model.js";

export const ACCESS_MODULES = [
  ["dashboard", "Dashboard"],
  ["industry-partners", "Industry Partners"],
  ["content-management", "Content Management"],
  ["career-guidance", "Career Guidance"],
  ["recruiter-account-status", "Recruiter Account Status"],
  ["internship-posted-list", "Internship Posted List"],
  ["job-posted-list", "Job Posted List"],
  ["premium-internship-program", "Premium Internship Program"],
  ["enroll-internship-program", "Enroll Internship Program"],
  ["corporate-launchpad-program", "Corporate Launchpad Program"],
  ["enroll-launchpad-program", "Enroll Launchpad Program"],
  ["student-account-status", "Account Status (Student)"],
  ["payment-management", "Payment Management"],
  ["recruiter-account-management", "Recruiter Account Management"],
  ["roles-and-permissions", "Roles and Permission"],
  ["settings", "Settings"],
  ["audit-logs", "Audit Logs"],
  ["reports", "Reports"],
  ["support-management", "Support Management"],
  ["interview-management", "Interview Management"],
  ["industry-partner-management", "Industry Partner Management"],
  ["subscription-management", "Subscription Management"],
].map(([key, label]) => (
  {
    key, label,
    actions: ["view", "create", "edit", "delete"]
  }));

const rolePermission = (module) => ({
  module,
  actions: ["view", "create", "edit", "delete"],
});

// Reusable access templates used when the administrator creates a sub-admin.
// The account may still be narrowed by supplying an explicit permissions list.
const DEFAULT_ROLE_TEMPLATES = {
  "Operations Admin": ["dashboard", "industry-partners", "content-management", "recruiter-account-status", "internship-posted-list", "job-posted-list", "enroll-internship-program", "student-account-status", "recruiter-account-management"],
  "Recruiter Admin": ["dashboard", "industry-partners", "recruiter-account-status", "internship-posted-list", "job-posted-list", "recruiter-account-management"],
  "Candidate Support Admin": ["dashboard", "career-guidance", "enroll-internship-program", "enroll-launchpad-program", "student-account-status"],
  "Finance Admin": ["dashboard", "payment-management"],
  "Program Admin": ["dashboard", "career-guidance", "internship-posted-list", "premium-internship-program", "enroll-internship-program", "corporate-launchpad-program", "enroll-launchpad-program"],
  "Compliance Admin": ["dashboard", "recruiter-account-status", "student-account-status", "recruiter-account-management", "settings"],
  "Technical Admin": ["dashboard", "content-management", "roles-and-permissions", "settings"],
};
const DEFAULT_ROLES = Object.keys(DEFAULT_ROLE_TEMPLATES);
const moduleKeys = new Set(ACCESS_MODULES.map(({ key }) => key));
const accessActions = new Set(ACCESS_MODULES.flatMap(({ actions }) => actions));

export const DEFAULT_ADMIN_ROLES = DEFAULT_ROLES;
export const DEFAULT_ROLE_PERMISSIONS = Object.freeze(
  Object.fromEntries(DEFAULT_ROLES.map((name) => [name, DEFAULT_ROLE_TEMPLATES[name].map(rolePermission)])),
);

const normalisePermissions = (permissions) => {
  const seen = new Set();
  return permissions.map(({ module, actions }) => {
    if (!moduleKeys.has(module))
      throw new ApiError(400, `Unsupported permission module: ${module}`);
    if (seen.has(module))
      throw new ApiError(400, `Permission module '${module}' was supplied more than once`);
    seen.add(module);
    const uniqueActions = [...new Set(actions)];
    uniqueActions.forEach((action) => {
      if (!accessActions.has(action)) {
        throw new ApiError(400, `Unsupported permission action: ${action}`);
      }
    });
    return { module, actions: uniqueActions };
  });
};

const ensureDefaultRoles = async () => Promise.all(DEFAULT_ROLES.map(async (name) => {
  const permissions = DEFAULT_ROLE_TEMPLATES[name].map(rolePermission);
  const role = await repository.findRoleByName(name);
  if (!role) return repository.createRole({ name, isSystemRole: true, permissions });
  if (role.isSystemRole !== true || !role.permissions?.length) {
    return repository.updateRoleById(role._id, { isSystemRole: true, permissions });
  }
  return role;
}));

const ensureRole = async (roleId) => {
  const role = await repository.findRoleById(roleId);
  if (!role) throw new ApiError(404, "Role not found");
  return role;
};

const formatProfile = (profile) => ({
  id: profile._id,
  fullName: profile.fullName,
  email: profile.user?.email,
  role: profile.role ? {
    id: profile.role._id,
    name: profile.role.name
  } : null,
  permissions: profile.permissions,
  expiryDate: profile.expiryDate,
  isActive: profile.isActive,
  canExportCsv: Boolean(profile.canExportCsv),
  lastLogin: profile.user?.lastLogin || null,
  createdAt: profile.createdAt,
  createdBy: profile.createdBy,
});

export const getAccessModules = () => ACCESS_MODULES;
export const assertSubAdminAccessState = (profile) => {
  if (!profile?.isActive) {
    throw new ApiError(403, "Sub-admin account is disabled");
  }

  if (profile.expiryDate && new Date(profile.expiryDate) <= new Date()) {
    throw new ApiError(403, "Sub-admin account has expired");
  }

  return profile;
};

export const getSubAdminAuthState = async (userId) =>
  assertSubAdminAccessState(await repository.findProfileByUserId(userId));

export const assertSubAdminPermission = (profile, module, action) => {
  if (!moduleKeys.has(module)) {
    throw new ApiError(400, `Unsupported permission module: ${module}`);
  }
  if (!accessActions.has(action)) {
    throw new ApiError(400, `Unsupported permission action: ${action}`);
  }

  assertSubAdminAccessState(profile);
  const permission = profile.permissions?.find((item) => item.module === module);
  if (!permission?.actions?.includes(action)) {
    throw new ApiError(403, "You do not have permission to perform this action");
  }

  return profile;
};

export const getRoles = async () => {
  await ensureDefaultRoles();
  return repository.findRoles();
};

export const getAccessStats = async () => {
  await ensureDefaultRoles();
  return repository.getAccessStats();
};

export const addRole = async (payload) => {
  if (await repository.findRoleByName(payload.name))
    throw new ApiError(409, "A role with this name already exists");
  return repository.createRole({
    ...payload,
    permissions: normalisePermissions(payload.permissions || []),
  });
};

export const editRole = async (id, payload) => {
  await ensureRole(id);
  const existing = payload.name && await repository.findRoleByName(payload.name);
  if (existing && existing._id.toString() !== id)
    throw new ApiError(409, "A role with this name already exists");
  const normalised = payload.permissions ? normalisePermissions(payload.permissions) : undefined;
  const role = await repository.updateRoleById(id, {
    ...payload,
    ...(normalised ? { permissions: normalised } : {}),
  });
  if (normalised) await repository.updateProfilesPermissionsByRole(id, normalised);
  return role;
};

export const removeRole = async (id) => {
  const role = await ensureRole(id);
  if (role.isSystemRole) throw new ApiError(400, "Default roles cannot be deleted");
  if (await repository.countProfilesByRole(id))
    throw new ApiError(409, "This role is assigned to one or more sub-admins");
  await repository.deleteRoleById(id);
};

const revokeUserSessions = async (userId) => {
  if (!userId) return;
  await Session.updateMany(
    { userId, userType: ROLES.SUB_ADMIN, isActive: true },
    { $set: { isActive: false, loggedOutAt: new Date(), expiresAt: new Date(Date.now() + 60_000) } },
  );
};

export const addSubAdmin = async (payload, createdBy) => {
  await ensureDefaultRoles();
  const role = await ensureRole(payload.roleId);
  const email = String(payload.email || "").trim().toLowerCase();
  if (await repository.findUserByEmail(email))
    throw new ApiError(409, "An account with this email already exists");
  const user = await repository.createUser({
    email,
    password: payload.password,
    role: ROLES.SUB_ADMIN,
    isActive: payload.isActive ?? true,
    isEmailVerified: true
  });

  try {
    const profile = await repository.createProfile({
      fullName: payload.fullName,
      user: user._id,
      role: payload.roleId,
      permissions: normalisePermissions(payload.permissions?.length ? payload.permissions : role.permissions || []),
      expiryDate: payload.expiryDate || null,
      isActive: payload.isActive ?? true,
      canExportCsv: Boolean(payload.canExportCsv),
      createdBy
    });

    return formatProfile(await repository.findProfileById(profile._id));
  } catch (error) { await repository.deleteUserById(user._id); throw error; }
};
export const getSubAdmins = async ({
  search, role, status, page, limit }) => {
  if (role) await ensureRole(role);

  const { profiles, total } = await repository.findProfiles({ search, role, status, page, limit });
  return {
    subAdmins: profiles.map(formatProfile),
    pagination: {
      currentPage: page, limit,
      totalRecords: total,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getSubAdmin = async (id) => {
  const profile = await repository.findProfileById(id);
  if (!profile)
    throw new ApiError(404, "Sub-admin not found");
  return formatProfile(profile);
};
export const editSubAdmin = async (id, payload) => {
  const profile = await repository.findProfileById(id);
  if (!profile)
    throw new ApiError(404, "Sub-admin not found");
  if (payload.roleId) await ensureRole(payload.roleId);
  if (payload.email) {
    const email = String(payload.email).trim().toLowerCase();
    if (email !== profile.user.email) {
      if (await repository.findUserByEmail(email))
        throw new ApiError(409, "An account with this email already exists");
      await repository.updateUserById(profile.user._id, { email });
    }
  }
  if (payload.password) {
    await repository.updateUserById(profile.user._id, { password: payload.password });
    await revokeUserSessions(profile.user._id);
  }
  if (payload.isActive !== undefined) {
    await repository.updateUserById(profile.user._id, { isActive: payload.isActive });
    if (!payload.isActive) await revokeUserSessions(profile.user._id);
  }
  const updates = {};

  ["fullName", "expiryDate", "isActive", "canExportCsv"].forEach((key) => {
    if (payload[key] !== undefined)
      updates[key] = payload[key];
  });

  if (payload.roleId) updates.role = payload.roleId;
  if (payload.permissions) updates.permissions = normalisePermissions(payload.permissions);
  return formatProfile(await repository.updateProfileById(id, updates));
};
export const setSubAdminStatus = (id, isActive) =>
  editSubAdmin(id, { isActive });
export const removeSubAdmin = async (id) => {
  const profile = await repository.findProfileById(id);
  if (!profile) throw new ApiError(404, "Sub-admin not found");

  await revokeUserSessions(profile.user._id);
  await repository.deleteProfileById(id);
  await repository.deleteUserById(profile.user._id);
};
