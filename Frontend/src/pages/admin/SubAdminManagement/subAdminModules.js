import {
  ADMIN_DASHBOARD_NAV,
  ADMIN_MANAGEMENT_GROUPS,
  ADMIN_SETTINGS_NAV,
} from "../../../constants/adminNavigation";

// Dynamically derived from AdminSidebar navigation config so portal pages and permissions never drift
export const ADMIN_PORTAL_MODULES = [
  {
    id: ADMIN_DASHBOARD_NAV.id,
    label: ADMIN_DASHBOARD_NAV.name,
    group: ADMIN_DASHBOARD_NAV.group,
    path: ADMIN_DASHBOARD_NAV.path,
  },
  ...ADMIN_MANAGEMENT_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      id: item.id,
      label: item.name,
      group: group.name,
      path: item.path,
    }))
  ),
  {
    id: ADMIN_SETTINGS_NAV.id,
    label: ADMIN_SETTINGS_NAV.name,
    group: ADMIN_SETTINGS_NAV.group,
    path: ADMIN_SETTINGS_NAV.path,
  },
];

export const createEmptyPermissions = () => {
  const initial = {};
  ADMIN_PORTAL_MODULES.forEach((mod) => {
    initial[mod.id] = { page: false, view: false, edit: false };
  });
  return initial;
};

export const normalizePermissions = (existing = {}) => {
  const base = createEmptyPermissions();
  Object.keys(base).forEach((key) => {
    if (existing?.[key]) {
      base[key] = { ...base[key], ...existing[key] };
    }
  });
  return base;
};

export const buildPermissions = (
  grantedIds = [],
  { view = true, edit = false } = {}
) => {
  const perms = createEmptyPermissions();
  grantedIds.forEach((id) => {
    if (perms[id]) {
      perms[id] = { page: true, view, edit };
    }
  });
  return perms;
};

export const countGrantedPages = (permissions = {}) =>
  Object.values(permissions).filter(
    (perm) => perm?.page || perm?.view || perm?.edit
  ).length;

export const computeAccessSummary = (permissions = {}) => {
  const count = countGrantedPages(permissions);
  if (count === 0) return "No Access";
  if (count >= ADMIN_PORTAL_MODULES.length) return "Full Access";
  return "Limited Access";
};
