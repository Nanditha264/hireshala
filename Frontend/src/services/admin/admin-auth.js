import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";
import {
  clearAuthStorage,
  safeSetItem,
} from "../../utils/helper/storageHelper";
import { tokenStorage } from "../../utils/helper/tokenStorage";
import { normalizeRole, isManagerRole } from "../../utils/helper/roleUtils";

/**
 * Helper to extract user role from API response or JWT
 */
function extractUserRole(responseData, token) {
  let role = responseData?.data?.user?.role || responseData?.data?.role;

  if (!role && token) {
    try {
      const parts = token.split(".");
      if (parts.length === 3) {
        const payload = JSON.parse(
          atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"))
        );
        role = payload?.role || payload?.userRole;
      }
    } catch {
      // Ignore decoding failure
    }
  }

  return role ? String(role).toLowerCase() : "";
}

/**
 * Admin Login Service
 * Authenticates admin / sub-admin accounts
 */
export async function adminLogin({ email, password }) {
  try {
    const response = await API.post("/auth/login", {
      email,
      password,
    });

    if (response.data?.data?.accessToken) {
      const token = response.data.data.accessToken;
      const detectedRole = extractUserRole(response.data, token);

      const isAllowedAdminRole =
        detectedRole === "" ||
        detectedRole === "admin" ||
        normalizeRole(detectedRole) === "subadmin" ||
        detectedRole === "super-admin" ||
        isManagerRole(detectedRole);

      if (!isAllowedAdminRole) {
        clearAuthStorage();
        return ApiResponseMessage.err({
          response: {
            data: {
              message:
                "Access denied. Admin portal is strictly restricted to administrator accounts.",
            },
          },
        });
      }

      clearAuthStorage();
      tokenStorage.setToken(token);
      safeSetItem("userRole", detectedRole || "admin");

      const userData = response.data?.data?.user || {
        email,
        role: detectedRole || "admin",
      };
      safeSetItem("user", JSON.stringify(userData));

      return ApiResponseMessage.success(response.data);
    }

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Admin login failed:", err);
    return ApiResponseMessage.err(err);
  }
}

/**
 * Admin Logout Service
 */
export function adminLogout() {
  clearAuthStorage();
  tokenStorage.clearToken();
}
