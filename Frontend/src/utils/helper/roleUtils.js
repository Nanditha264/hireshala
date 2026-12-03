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
 * Checks whether a role represents an HR / Premium Job Manager account.
 */
export const isManagerRole = (role) => {
  const normalized = normalizeRole(role);
  return normalized === "manager" || normalized === "hrmanager";
};
