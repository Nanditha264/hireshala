/**
 * Normalize a role string for comparison (lowercase, strip "-" and "_").
 * Aligns backend "subadmin" with frontend "sub-admin" / "sub_admin".
 */
export const normalizeRole = (role) =>
  String(role || "")
    .trim()
    .toLowerCase()
    .replace(/[-_]/g, "");

/**
 * Returns true if the logged-in user is permitted to export CSVs.
 * Admins/super-admins are always allowed; sub-admins require `user.canExportCsv`.
 */
export const canCurrentUserExportCsv = () => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    return true;
  }
  const role = normalizeRole(localStorage.getItem("userRole"));
  if (role !== "subadmin") {
    return true;
  }
  try {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    return Boolean(user?.canExportCsv);
  } catch {
    return false;
  }
};

/**
 * Checks whether a role represents a Premium Job Manager account.
 */
export const isManagerRole = (role) => {
  const normalized = normalizeRole(role);
  return (
    normalized === "manager" ||
    normalized === "hrmanager" ||
    normalized === "premiumjobmanager"
  );
};
