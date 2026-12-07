import axios from "axios";
import getTokenForPrivateApi from "./helper/getTokenForPrivateApi";
import { handleApiError, isAuthError } from "./error/errorHandler";
import { clearAuthStorage } from "./helper/storageHelper";
import { normalizeRole, isManagerRole } from "./helper/roleUtils";
import { MANAGED_RECRUITER_LOGIN_ROUTE } from "./helper/recruiterBasePath";
import toast from "react-hot-toast";
import {
  startTokenExpirationWatcher,
  stopTokenExpirationWatcher,
} from "./session/tokenExpirationHandler";

const getLoginRedirectPath = () => {
  const path = typeof window !== "undefined" ? window.location.pathname : "";
  const role =
    typeof localStorage !== "undefined"
      ? String(localStorage.getItem("userRole") || "").toLowerCase()
      : "";

  if (
    path.startsWith("/admin") ||
    path.startsWith("/premium-job-manager") ||
    role === "admin" ||
    normalizeRole(role) === "subadmin" ||
    isManagerRole(role)
  ) {
    return import.meta.env.VITE_SUPER_ADMIN_ROUTE || "/hs-secure-root-9874/login";
  }

  if (
    path.startsWith("/premium-hr-recruiter") ||
    path.startsWith("/recruiter-manage-hiring") ||
    role === "managed_hiring_recruiter" ||
    role === "managed_recruiter"
  ) {
    return MANAGED_RECRUITER_LOGIN_ROUTE;
  }

  if (
    path.startsWith("/recruiter") ||
    role === "recruiter" ||
    role === "employer"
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

let pendingRedirectTimer = null;

export const clearPendingLoginRedirect = () => {
  if (pendingRedirectTimer !== null) {
    clearTimeout(pendingRedirectTimer);
    pendingRedirectTimer = null;
  }
};

const scheduleLoginRedirect = (delayMs) => {
  const redirectPath = getLoginRedirectPath();
  if (!redirectPath || typeof window === "undefined") {
    return null;
  }

  clearPendingLoginRedirect();
  pendingRedirectTimer = setTimeout(() => {
    pendingRedirectTimer = null;
    if (typeof window !== "undefined" && window.location?.replace) {
      window.location.replace(redirectPath);
    }
  }, delayMs);

  return pendingRedirectTimer;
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
      clearPendingLoginRedirect();
      startTokenExpirationWatcher(data.token);

      return config;
    }

    // Stop watcher & clear auth state
    stopTokenExpirationWatcher();
    clearAuthStorage();

    // Redirect to relevant login page after brief pause
    scheduleLoginRedirect(1200);

    const authErr = new Error("No authentication token found");
    authErr.isAuthError = true;
    throw authErr;
  },
  (error) => {
    throw error;
  },
);

const isUserNotFoundPayload = (code, message) =>
  code === "USER_NOT_FOUND" ||
  (typeof message === "string" && message.toLowerCase().includes("user not found"));

const handleUserNotFoundSession = (warnMessage, toastMessage) => {
  console.warn(warnMessage);
  clearAuthStorage();
  stopTokenExpirationWatcher();
  toast.error(toastMessage, { id: "user-not-found-toast" });
  scheduleLoginRedirect(1000);
};

PrivateApi.interceptors.response.use(
  (response) => {
    // Check if backend returns 200 OK with success: false and USER_NOT_FOUND
    if (
      response?.data?.success === false &&
      isUserNotFoundPayload(response?.data?.code, response?.data?.message)
    ) {
      handleUserNotFoundSession(
        "[PrivateApi] USER_NOT_FOUND in response data. Logging out...",
        "User session expired or user not found. Please log in again.",
      );
    }
    return response;
  },
  async (error) => {
    const originalConfig = error.config || {};
    const errCode = error.response?.data?.code;
    const errMsg = error.response?.data?.message || error?.message;

    // Check for USER_NOT_FOUND in error response
    if (isUserNotFoundPayload(errCode, errMsg)) {
      handleUserNotFoundSession(
        "[PrivateApi] USER_NOT_FOUND error response. Logging out...",
        "User account not found or session invalid. Please log in again.",
      );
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

      scheduleLoginRedirect(1500);

      throw error;
    }

    // Use global error handler for all other errors
    const isSkipToast =
      (isAuthError(error) && originalConfig._retry) ||
      Boolean(originalConfig.skipToast || originalConfig.suppressErrorToast);

    handleApiError(error, {
      showToast: !isSkipToast,
      logError: true,
    });

    throw error;
  },
);

export default PrivateApi;