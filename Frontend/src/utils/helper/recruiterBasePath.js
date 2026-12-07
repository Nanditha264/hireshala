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

export const MANAGED_RECRUITER_LOGIN_ROUTE =
  import.meta.env.VITE_MANAGED_RECRUITER_ROUTE || "/hs-managed-hr-9874/login";

export const isManagedHiringPortalPath = (pathname = "") =>
  pathname.startsWith("/premium-hr-recruiter") ||
  pathname.startsWith("/recruiter-manage-hiring");
