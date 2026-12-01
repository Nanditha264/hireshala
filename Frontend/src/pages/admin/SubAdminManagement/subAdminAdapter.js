import { createEmptyPermissions } from "./subAdminModules";

/**
 * Explicit 1-to-1 mapping from frontend ADMIN_PORTAL_MODULES IDs to backend module keys.
 * Frontend IDs without an unambiguous backend equivalent are intentionally omitted.
 */
export const FRONTEND_TO_BACKEND_MODULE_MAP = {
  dashboard: "dashboard",
  user_management: "student-account-status",
  career_support: "career-guidance",
  internship_program_enquiry: "premium-internship-program",
  internship_program_enrolls: "enroll-internship-program",
  corporate_launchpad_enquiry: "corporate-launchpad-program",
  corporate_launchpad_enrolls: "enroll-launchpad-program",
  recruiter_accounts_status: "recruiter-account-status",
  jobs_posted_list: "job-posted-list",
  internships_posted_list: "internship-posted-list",
  payment_management: "payment-management",
  sub_admin_control: "roles-and-permissions",
  settings: "settings",
};

const BACKEND_TO_FRONTEND_MODULE_MAP = Object.entries(
  FRONTEND_TO_BACKEND_MODULE_MAP
).reduce((acc, [frontendId, backendKey]) => {
  acc[backendKey] = frontendId;
  return acc;
}, {});

const formatDateOnly = (value) => {
  if (!value) return "";
  const str = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    return str.slice(0, 10);
  }
  const dt = new Date(str);
  return Number.isNaN(dt.getTime()) ? "" : dt.toISOString().slice(0, 10);
};

const isDateInPast = (expiryDate) => {
  if (!expiryDate) return false;
  const str = String(expiryDate).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    const todayIso = new Date().toISOString().slice(0, 10);
    return str < todayIso;
  }
  const dt = new Date(str);
  if (Number.isNaN(dt.getTime())) return false;
  return dt.getTime() < Date.now();
};

// TODO: Backend supports "create" and "delete" actions, which have no UI control yet.
const uiPermToBackendActions = (perm) => {
  if (!perm || (!perm.page && !perm.view && !perm.edit)) return [];

  const actions = [];
  if (perm.view || (perm.page && !perm.edit)) {
    actions.push("view");
  }
  if (perm.edit) {
    actions.push("edit");
  }
  return actions;
};

// Start from existing backend actions, update only "view" and "edit" from UI,
// and preserve all other actions (e.g. "create", "delete") unchanged.
const mergeActionsWithUi = (perm, rawActions = []) => {
  const actionSet = new Set(Array.isArray(rawActions) ? rawActions : []);

  if (perm?.view) {
    actionSet.add("view");
  } else {
    actionSet.delete("view");
  }

  if (perm?.edit) {
    actionSet.add("edit");
  } else {
    actionSet.delete("edit");
  }

  return Array.from(actionSet);
};

/**
 * Convert backend permissions array [{ module, actions }] into the UI permissions map.
 */
export function apiPermissionsToUi(apiPermissions = []) {
  const uiPermissions = createEmptyPermissions();
  if (!Array.isArray(apiPermissions)) return uiPermissions;

  apiPermissions.forEach((entry) => {
    const frontendId = BACKEND_TO_FRONTEND_MODULE_MAP[entry?.module];
    if (!frontendId || !uiPermissions[frontendId]) return;

    const actions = Array.isArray(entry.actions) ? entry.actions : [];
    const actionSet = new Set(actions);

    // TODO: Backend "create" and "delete" actions have no UI control yet.
    uiPermissions[frontendId] = {
      page: actionSet.size > 0,
      view: actionSet.has("view"),
      edit: actionSet.has("edit"),
    };
  });

  return uiPermissions;
}

/**
 * Convert UI permissions map { [moduleId]: { page, view, edit } } into the backend array.
 * On edit, starts from rawPermissions, replaces only mapped modules with UI selections,
 * and preserves all unmapped backend modules unchanged.
 */
export function uiPermissionsToApi(uiPermissions = {}, rawPermissions = []) {
  const merged = [];
  const handledMappedModules = new Set();

  if (Array.isArray(rawPermissions)) {
    rawPermissions.forEach((entry) => {
      const backendModule = entry?.module;
      if (!backendModule) return;

      const frontendId = BACKEND_TO_FRONTEND_MODULE_MAP[backendModule];
      if (!frontendId) {
        merged.push({
          module: backendModule,
          actions: Array.isArray(entry.actions) ? [...entry.actions] : [],
        });
        return;
      }

      handledMappedModules.add(backendModule);
      const actions = mergeActionsWithUi(
        uiPermissions?.[frontendId],
        entry.actions
      );
      if (actions.length > 0) {
        merged.push({ module: backendModule, actions });
      }
    });
  }

  Object.entries(FRONTEND_TO_BACKEND_MODULE_MAP).forEach(
    ([frontendId, backendModule]) => {
      if (handledMappedModules.has(backendModule)) return;
      const actions = uiPermToBackendActions(uiPermissions?.[frontendId]);
      if (actions.length > 0) {
        merged.push({ module: backendModule, actions });
      }
    }
  );

  return merged;
}

/**
 * Map a backend sub-admin record to the UI row/modal shape.
 */
export function adaptSubAdminFromApi(item = {}) {
  const expiryDate = item.expiryDate ?? null;
  const expired = isDateInPast(expiryDate);
  const isActive = Boolean(item.isActive);

  let status = "Inactive";
  if (expired) {
    status = "Expired";
  } else if (isActive) {
    status = "Active";
  }

  const rawPermissions = Array.isArray(item.permissions)
    ? item.permissions
        .filter((p) => p?.module)
        .map((p) => ({
          module: p.module,
          actions: Array.isArray(p.actions) ? [...p.actions] : [],
        }))
    : [];

  return {
    id: item.id || item._id || "",
    name: item.fullName || "",
    email: item.email || "",
    // TODO: mobile has no backend field
    mobile: "",
    role: item.role?.name || "",
    roleId: item.role?.id || item.role?._id || "",
    createdAt: formatDateOnly(item.createdAt),
    date: formatDateOnly(expiryDate),
    isActive,
    status,
    lastLogin: item.lastLogin || null,
    createdBy: item.createdBy || null,
    rawPermissions,
    permissions: apiPermissionsToUi(rawPermissions),
  };
}

/**
 * Map modal form data into the backend create/update payload.
 * Always includes the full `permissions` array so edits do not reset backend permissions to [].
 */
export function adaptSubAdminToApi(formData = {}, mode = "create") {
  const payload = {
    fullName: formData.fullName?.trim() || "",
    email: formData.email?.trim() || "",
    roleId: formData.roleId || "",
    expiryDate: formData.expiryDate
      ? new Date(`${formData.expiryDate}T00:00:00.000Z`).toISOString()
      : null,
    isActive: formData.accountStatus === "Active",
    permissions: uiPermissionsToApi(
      formData.permissions,
      mode === "edit" ? formData.rawPermissions : []
    ),
  };

  // TODO: mobile has no backend field, so formData.mobile is omitted from the payload.

  if (mode === "create" || formData.password) {
    payload.password = formData.password || "";
    payload.confirmPassword = formData.confirmPassword || "";
  }

  return payload;
}

/**
 * Map backend stats payload to the UI stat cards shape.
 */
export function adaptStatsFromApi(statsPayload = {}) {
  const active = Number(statsPayload?.activeSubAdmins) || 0;
  const inactive = Number(statsPayload?.inactiveSubAdmins) || 0;

  return {
    total: active + inactive,
    active,
    inactive,
    totalRoles: Number(statsPayload?.totalRoles) || 0,
    totalPermissionAssignments:
      Number(statsPayload?.totalPermissionAssignments) || 0,
  };
}

/**
 * Normalize backend roles response into [{ id, name }].
 */
export function adaptRolesFromApi(rolesPayload) {
  const rawList = Array.isArray(rolesPayload)
    ? rolesPayload
    : Array.isArray(rolesPayload?.roles)
      ? rolesPayload.roles
      : [];

  return rawList
    .map((role) => ({
      id: role?.id || role?._id || "",
      name: role?.name || "",
    }))
    .filter((role) => role.id && role.name);
}
