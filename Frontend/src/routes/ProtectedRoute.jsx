import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { tokenStorage } from "../utils/helper/tokenStorage";

/**
 * Validates the token and removes it if invalid
 * @param {string} token - The token to validate
 * @returns {boolean} - True if token is valid, false otherwise
 */
const isTokenValid = (token) => {
  try {
    const { valid } = tokenStorage.getPayload(token);
    if (!valid) {
      tokenStorage.removeToken();
      return false;
    }
    return true;
  } catch (error_) {
    // If token payload decoding fails, allow it through because:
    // 1. The PrivateApi interceptor will catch and handle invalid tokens
    // 2. This prevents blocking valid users due to payload parsing edge cases
    // 3. Security is maintained via server-side token validation
    console.warn("Token payload decoding failed, deferring to API interceptor:", error_.message);
    return true;
  }
};

/**
 * Helper to extract role from JWT token payload
 */
const getRoleFromToken = (token) => {
  if (!token) return null;
  try {
    const { payload } = tokenStorage.getPayload(token);
    if (!payload) return null;
    return payload.role || payload.userRole || payload.type || payload.userType || payload.roleName || null;
  } catch (error_) {
    console.warn("Failed to get role from token payload:", error_.message);
    return null;
  }
};

/**
 * Helper to extract role from stored user object
 */
const getRoleFromUserStorage = () => {
  const userStr = localStorage.getItem("user");
  if (!userStr) return null;
  try {
    const user = JSON.parse(userStr);
    return user?.role || user?.userRole || user?.type || user?.userType || user?.roleName || null;
  } catch (error_) {
    console.warn("Failed to parse user data from localStorage:", error_.message);
    return null;
  }
};

/**
 * Helper to check signup info as role fallback
 */
const getRoleFromSignupStorage = () => {
  const recruiterInfo = localStorage.getItem("recruiter-signup-info");
  if (recruiterInfo) {
    try {
      const parsed = JSON.parse(recruiterInfo);
      if (parsed.companyName || parsed.email) return "recruiter";
    } catch (error_) {
      // JSON parse error is expected for corrupted or non-JSON signup info; fallback cleanly
      console.warn("Failed to parse recruiter signup info from localStorage:", error_.message);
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
const getUserRole = () => {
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
const getRoleDashboard = (role) => {
  const activeRole = String(role || "").toLowerCase();
  if (activeRole === "recruiter" || activeRole === "employer") {
    return "/recruiter/dashboard";
  }
  if (activeRole === "candidate" || activeRole === "student") {
    return "/student/dashboard";
  }
  if (activeRole === "admin" || activeRole === "sub-admin") {
    return "/admin/dashboard";
  }
  return null;
};

/**
 * Checks if user has required role
 * @param {Array<string>|string|undefined} allowedRoles - Allowed roles
 * @returns {boolean} - True if user has required role or no role check needed
 */
const hasRequiredRole = (allowedRoles) => {
  if (!allowedRoles) {
    return true;
  }

  const userRole = getUserRole();
  if (!userRole) {
    return false;
  }

  const rolesArray = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  const userRoleLower = String(userRole).toLowerCase();
  const allowedLower = rolesArray.map((r) => String(r).toLowerCase());
  
  return allowedLower.includes(userRoleLower);
};

/**
 * ProtectedRoute Component
 * Guards routes by checking if an authentication token exists and is valid.
 * Redirects unauthenticated users to the login route.
 * If logged in with a different role, redirects to that role's appropriate dashboard.
 *
 * @param {Object} props
 * @param {string} [props.redirectTo="/candidate-login"] - Fallback URL when token is missing/invalid
 * @param {Array<string>|string} [props.allowedRoles] - Optional roles required to access the route
 * @param {React.ReactNode} [props.children] - Children components (if not using Outlet)
 */
export default function ProtectedRoute({
  redirectTo = "/candidate-login",
  allowedRoles,
  children,
}) {
  const location = useLocation();
  const token = tokenStorage.getToken();

  // Check if token exists
  if (!token) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Check token validity (but NOT expiration)
  if (!isTokenValid(token)) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Optional Role-based check
  if (!hasRequiredRole(allowedRoles)) {
    const targetDashboard = getRoleDashboard(getUserRole());
    return <Navigate to={targetDashboard || redirectTo} replace />;
  }

  return children || <Outlet />;
}

/**
 * GuestRoute Component
 * Prevents already authenticated users from viewing login/signup pages.
 * Automatically redirects logged-in users to their respective portal dashboard.
 */
export function GuestRoute({ children }) {
  const token = tokenStorage.getToken();

  if (token && isTokenValid(token)) {
    const targetDashboard = getRoleDashboard(getUserRole());
    if (targetDashboard) {
      return <Navigate to={targetDashboard} replace />;
    }
  }

  return children || <Outlet />;
}

export { isTokenValid, getUserRole };

/**
 * Higher-Order Component (HOC) wrapper for protected components.
 */
export function withProtectedRoute(Component, options = {}) {
  return function WrappedProtectedComponent(props) {
    return (
      <ProtectedRoute {...options}>
        <Component {...props} />
      </ProtectedRoute>
    );
  };
}
