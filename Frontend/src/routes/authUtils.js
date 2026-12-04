import { tokenStorage } from "../utils/helper/tokenStorage";
import { normalizeRole, isManagerRole } from "../utils/helper/roleUtils";

/**
 * Validates whether the token is a structurally valid JWT
 * and removes it if completely invalid/corrupted
 * @param {string} token - The token to validate
 * @returns {boolean} - True if token is valid, false otherwise
 */
export const isTokenValid = (token) => {
  if (!token || typeof token !== "string" || token.trim() === "" || token === "null" || token === "undefined") {
    return false;
  }

  try {
    const { valid } = tokenStorage.getPayload(token);
    if (!valid) {
      tokenStorage.removeToken();
      return false;
    }
    return true;
  } catch (error_) {
    console.warn("Token payload decoding failed, deferring to API interceptor:", error_?.message);
    return true;
  }
};

/**
 * Helper to extract role from JWT token payload
 */
export const getRoleFromToken = (token) => {
  if (!token) return null;
  try {
    const { payload } = tokenStorage.getPayload(token);
    if (!payload) return null;
    return payload.role || payload.userRole || payload.type || payload.userType || payload.roleName || null;
  } catch (error_) {
    console.warn("Failed to get role from token payload:", error_?.message);
    return null;
  }
};

/**
 * Helper to extract role from stored user object
 */
export const getRoleFromUserStorage = () => {
  const userStr = localStorage.getItem("user");
  if (!userStr) return null;
  try {
    const user = JSON.parse(userStr);
    return user?.role || user?.userRole || user?.type || user?.userType || user?.roleName || null;
  } catch (error_) {
    console.warn("Failed to parse user data from localStorage:", error_?.message);
    return null;
  }
};

/**
 * Helper to check signup info as role fallback
 */
export const getRoleFromSignupStorage = () => {
  const recruiterInfo = localStorage.getItem("recruiter-signup-info");
  if (recruiterInfo) {
    try {
      const parsed = JSON.parse(recruiterInfo);
      if (parsed.companyName || parsed.email) return "recruiter";
    } catch (error_) {
      console.warn("Failed to parse recruiter signup info from localStorage:", error_?.message);
    }
  }

  const candidateInfo = localStorage.getItem("candidate-signup-info");
  if (candidateInfo) return "candidate";

  return null;
};

/**
 * Extracts user role using token payload, localStorage user, userRole key, or signup info
 * @returns {string|null} - User role or null if not found
 */
export const getUserRole = () => {
  const token = tokenStorage.getToken();
  const tokenRole = getRoleFromToken(token);
  if (tokenRole) return tokenRole;

  const storageRole = getRoleFromUserStorage();
  if (storageRole) return storageRole;

  const keyRole = localStorage.getItem("userRole");
  if (keyRole) return keyRole;

  return getRoleFromSignupStorage();
};

/**
 * Maps role name to corresponding dashboard route path
 */
export const getRoleDashboard = (role) => {
  const activeRole = String(role || "").toLowerCase();
  if (
    activeRole === "managed_hiring_recruiter" ||
    activeRole === "managed-hiring" ||
    activeRole === "managed_recruiter"
  ) {
    return "/premium-hr-recruiter/dashboard";
  }
  if (activeRole === "recruiter" || activeRole === "employer" || activeRole === "company") {
    const portalMode = localStorage.getItem("recruiterPortalMode");
    if (portalMode === "managed_hiring") {
      return "/premium-hr-recruiter/dashboard";
    }
    try {
      const userStr = localStorage.getItem("user");
      if (userStr) {
        const u = JSON.parse(userStr);
        if (u?.isManagedHiring || u?.isAdminManaged || u?.portalMode === "managed_hiring") {
          return "/premium-hr-recruiter/dashboard";
        }
      }
    } catch (error_) {
      console.warn("Failed to parse user portal mode from localStorage:", error_?.message);
    }
    return "/recruiter/dashboard";
  }
  if (activeRole === "candidate" || activeRole === "student") {
    return "/student/dashboard";
  }
  if (activeRole === "admin" || normalizeRole(activeRole) === "subadmin") {
    return "/admin/dashboard";
  }
  if (isManagerRole(activeRole)) {
    return "/premium-job-manager";
  }
  return null;
};

/**
 * Checks if user has required role
 * @param {Array<string>|string|undefined} allowedRoles - Allowed roles
 * @returns {boolean} - True if user has required role or no role check needed
 */
export const hasRequiredRole = (allowedRoles) => {
  if (!allowedRoles) {
    return true;
  }

  const userRole = getUserRole();
  if (!userRole) {
    return false;
  }

  const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  const normalizeForComparison = (value) => {
    if (normalizeRole(value) === "subadmin") return "subadmin";
    if (isManagerRole(value)) return "manager";
    return String(value).toLowerCase();
  };
  const userRoleLower = normalizeForComparison(userRole);
  const allowedLower = rolesArray.map(normalizeForComparison);

  return allowedLower.includes(userRoleLower);
};
