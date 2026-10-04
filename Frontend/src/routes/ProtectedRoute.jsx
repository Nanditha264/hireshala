import { Navigate, Outlet, useLocation } from "react-router-dom";
import { tokenStorage } from "../utils/helper/tokenStorage";
import {
  isTokenValid,
  getUserRole,
  getRoleDashboard,
  hasRequiredRole,
} from "./authUtils";

/**
 * ProtectedRoute Component
 * Guards routes by checking if an authentication token exists and is structurally valid.
 * Redirects unauthenticated users to the specified login route.
 * If logged in with an unauthorized role, redirects to that user's appropriate dashboard.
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

  // 1. Check if token exists
  if (!token) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // 2. Check token validity
  if (!isTokenValid(token)) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // 3. Optional Role-based check
  if (!hasRequiredRole(allowedRoles)) {
    const userRole = getUserRole();
    const targetDashboard = getRoleDashboard(userRole);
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
    const userRole = getUserRole();
    const targetDashboard = getRoleDashboard(userRole);
    if (targetDashboard) {
      return <Navigate to={targetDashboard} replace />;
    }
  }

  return children || <Outlet />;
}

// Re-export utility functions for backward compatibility
export { isTokenValid, getUserRole, getRoleDashboard, hasRequiredRole };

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
