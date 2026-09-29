import axios from "axios";
import getTokenForPrivateApi from "./helper/getTokenForPrivateApi";
import { handleApiError, isAuthError } from "./error/errorHandler";
import { tokenStorage } from "./helper/tokenStorage";
import toast from "react-hot-toast";
import {
  startTokenExpirationWatcher,
  stopTokenExpirationWatcher,
} from "./session/tokenExpirationHandler";

const PrivateApi = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  withCredentials: true, // Automatically send cookies including refresh token
});

PrivateApi.interceptors.request.use(
  async (config) => {
    console.log(
      "[PrivateApi] 🚀 Request interceptor triggered for:",
      config.url,
    );

    const { data, success } = await getTokenForPrivateApi();
    console.log("[PrivateApi] getTokenForPrivateApi result:", { success });

    if (success) {
      config.headers.Authorization = `Bearer ${data.token}`;
      console.log("[PrivateApi] ✅ Token attached to request");

      // Start or reset the global token expiration watcher
      // This will:
      // - Decode the JWT and extract exp claim
      // - Schedule a warning when 13 minutes remain
      // - Only create one timer (no duplicates on multiple requests)
      startTokenExpirationWatcher(data.token);

      return config;
    }

    console.log("[PrivateApi] ❌ Failed to get token");

    // Check if this is a recoverable error (invalid refresh token)
    const isRecoverable = data?.response?.data?.isRecoverable;

    if (!isRecoverable) {
      // Non-recoverable error - redirect to login
      // Stop the expiration watcher since session is ending
      stopTokenExpirationWatcher();

      setTimeout(() => {
        window.location.replace("/");
      }, 1500);
    }
    // For recoverable errors, don't redirect - let the UI handle it

    throw new Error("No authentication token found");
  },
  (error) => {
    console.log("[PrivateApi] ⚠️ Request interceptor error:", error);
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
      tokenStorage.removeToken();
      localStorage.removeItem("user");
      localStorage.removeItem("userRole");
      stopTokenExpirationWatcher();
      toast.error("User session expired or user not found. Please log in again.", {
        id: "user-not-found-toast",
      });
      setTimeout(() => {
        window.location.replace("/");
      }, 1000);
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
      tokenStorage.removeToken();
      localStorage.removeItem("user");
      localStorage.removeItem("userRole");
      stopTokenExpirationWatcher();
      toast.error("User account not found or session invalid. Please log in again.", {
        id: "user-not-found-toast",
      });
      setTimeout(() => {
        window.location.replace("/");
      }, 1000);
      throw error;
    }

    // Handle 401 Unauthorized - try to refresh token
    if (
      isAuthError(error) &&
      !originalConfig._retry &&
      error.response?.data?.code !== "REFRESH_FAILED"
    ) {
      originalConfig._retry = true;

      // Get a fresh token (refresh happens silently in getTokenForPrivateApi)
      const { data: tokenData, success } = await getTokenForPrivateApi();

      if (success) {
        // Update the authorization header with new token
        originalConfig.headers.Authorization = `Bearer ${tokenData.token}`;

        // Reset the expiration watcher with the new token
        startTokenExpirationWatcher(tokenData.token);

        // Retry the original request
        return PrivateApi(originalConfig);
      }

      // Check if refresh failed due to invalid token (recoverable by refresh page)
      const isRecoverable = tokenData?.response?.data?.isRecoverable;

      if (isRecoverable) {
        stopTokenExpirationWatcher();
        throw new Error("Invalid refresh token - please refresh the page");
      }

      // Refresh failed - redirect to login
      stopTokenExpirationWatcher();

      setTimeout(() => {
        window.location.replace("/");
      }, 2000);

      throw error;
    }

    // Use global error handler for all other errors
    const isSkipToast = isAuthError(error) && originalConfig._retry;

    handleApiError(error, {
      showToast: !isSkipToast,
      logError: true,
    });

    throw error;
  },
);

export default PrivateApi;
