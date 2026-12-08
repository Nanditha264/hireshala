/**
 * Resolves the active recruiter portal base path from the current route pathname.
 * Keeps /premium-hr-recruiter and /recruiter-manage-hiring users inside their
 * respective portals instead of leaking to /recruiter/*.
 */
export const getRecruiterBasePath = (pathname = "") => {
  if (pathname.startsWith("/premium-hr-recruiter")) {
    return "/premium-hr-recruiter";
  }
  if (pathname.startsWith("/recruiter-manage-hiring")) {
    return "/recruiter-manage-hiring";
  }
  return "/recruiter";
};

export const ADMIN_LOGIN_ROUTE =
  import.meta.env.VITE_SUPER_ADMIN_ROUTE || "/hs-secure-root-9874/login";

export const isManagedHiringPortalPath = (pathname = "") =>
  pathname.startsWith("/premium-hr-recruiter") ||
  pathname.startsWith("/recruiter-manage-hiring");
