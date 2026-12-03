import axios from "axios";
import getTokenForPrivateApi from "./helper/getTokenForPrivateApi";
import { handleApiError, isAuthError } from "./error/errorHandler";
import { clearAuthStorage } from "./helper/storageHelper";
import { normalizeRole, isManagerRole } from "./helper/roleUtils";
import toast from "react-hot-toast";
import {
  startTokenExpirationWatcher,
  stopTokenExpirationWatcher,
} from "./session/tokenExpirationHandler";

const getLoginRedirectPath = () => {
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  const role = String(localStorage.getItem("userRole") || "").toLowerCase();

  if (path.startsWith("/hr-manager") || path.startsWith("/hrmanager")) {
    return null;
  }

  if (
    path.startsWith("/admin") ||
    role === "admin" ||
    normalizeRole(role) === "subadmin" ||
    isManagerRole(role)
  ) {
    return import.meta.env.VITE_SUPER_ADMIN_ROUTE || "/hs-secure-root-9874/login";
  }

  if (
    path.startsWith("/recruiter") ||
    path.startsWith("/premium-hr-recruiter") ||
    path.startsWith("/recruiter-manage-hiring") ||
    role === "recruiter" ||
    role === "employer" ||
    role === "managed_hiring_recruiter" ||
    role === "managed_recruiter"
  ) {
    return "/recruiter-login";
  }
  if (
    path.startsWith("/student") ||
    path.startsWith("/candidate") ||
    role === "candidate" ||
    role === "student"
  ) {
    return "/candidate-login";
  }
  return "/";
};

const PrivateApi = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:5000/api/v1",
  withCredentials: true, // Automatically send cookies including refresh token
});

PrivateApi.interceptors.request.use(
  async (config) => {
    const { data, success } = await getTokenForPrivateApi();

    if (success && data?.token) {
      if (config.headers?.set) {
        config.headers.set("Authorization", `Bearer ${data.token}`);
      } else {
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${data.token}`;
      }

      // Start or reset the token expiration watcher
      startTokenExpirationWatcher(data.token);

      return config;
    }

    // Stop watcher & clear auth state
    stopTokenExpirationWatcher();
    clearAuthStorage();

    // Redirect to relevant login page after brief pause
    const redirectPath = getLoginRedirectPath();
    if (redirectPath) {
      setTimeout(() => {
        window.location.replace(redirectPath);
      }, 1200);
    }

    const authErr = new Error("No authentication token found");
    authErr.isAuthError = true;
    throw authErr;
  },
  (error) => {
    throw error;
  },
);

PrivateApi.interceptors.response.use(
  (response) => {
    // Check if backend returns 200 OK with success: false and USER_NOT_FOUND
    if (
      response?.data?.success === false &&
      (response?.data?.code === "USER_NOT_FOUND" ||
        response?.data?.message?.toLowerCase?.()?.includes("user not found"))
    ) {
      console.warn("[PrivateApi] USER_NOT_FOUND in response data. Logging out...");
      clearAuthStorage();
      stopTokenExpirationWatcher();
      toast.error("User session expired or user not found. Please log in again.", {
        id: "user-not-found-toast",
      });
      const redirectPath = getLoginRedirectPath();
      if (redirectPath) {
        setTimeout(() => {
          window.location.replace(redirectPath);
        }, 1000);
      }
      return response;
    }
    return response;
  },
  async (error) => {
    const originalConfig = error.config || {};
    const errCode = error.response?.data?.code;
    const errMsg = error.response?.data?.message || error?.message;

    // Check for USER_NOT_FOUND in error response
    if (
      errCode === "USER_NOT_FOUND" ||
      (typeof errMsg === "string" && errMsg.toLowerCase().includes("user not found"))
    ) {
      console.warn("[PrivateApi] USER_NOT_FOUND error response. Logging out...");
      clearAuthStorage();
      stopTokenExpirationWatcher();
      toast.error("User account not found or session invalid. Please log in again.", {
        id: "user-not-found-toast",
      });
      const redirectPath = getLoginRedirectPath();
      if (redirectPath) {
        setTimeout(() => {
          window.location.replace(redirectPath);
        }, 1000);
      }
      throw error;
    }

    // Handle 401 Unauthorized - try to refresh token
    if (
      isAuthError(error) &&
      !originalConfig._retry &&
      error.response?.data?.code !== "REFRESH_FAILED"
    ) {
      originalConfig._retry = true;

      // Get fresh token (refresh happens silently with concurrency lock in getTokenForPrivateApi)
      const { data: tokenData, success } = await getTokenForPrivateApi();

      if (success && tokenData?.token) {
        if (originalConfig.headers?.set) {
          originalConfig.headers.set("Authorization", `Bearer ${tokenData.token}`);
        } else {
          originalConfig.headers = originalConfig.headers || {};
          originalConfig.headers.Authorization = `Bearer ${tokenData.token}`;
        }

        startTokenExpirationWatcher(tokenData.token);

        // Retry original request
        return PrivateApi(originalConfig);
      }

      // Refresh failed - clean auth and redirect
      stopTokenExpirationWatcher();
      clearAuthStorage();

      const redirectPath = getLoginRedirectPath();
      if (redirectPath) {
        setTimeout(() => {
          window.location.replace(redirectPath);
        }, 1500);
      }

      throw error;
    }

    // Use global error handler for all other errors
    const isSkipToast =
      (isAuthError(error) && originalConfig._retry) ||
      Boolean(originalConfig.skipToast);

    handleApiError(error, {
      showToast: !isSkipToast,
      logError: true,
    });

    throw error;
  },
);

export default PrivateApi;