import axios from "axios";
import getTokenForPrivateApi from "./helper/getTokenForPrivateApi";
import { handleApiError, isAuthError } from "./error/errorHandler";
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
    return response;
  },
  async (error) => {
    const originalConfig = error.config;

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
        // This will dismiss the old warning (if any) and schedule a new one
        startTokenExpirationWatcher(tokenData.token);

        // Retry the original request
        return PrivateApi(originalConfig);
      }

      // Check if refresh failed due to invalid token (recoverable by refresh page)
      const isRecoverable = tokenData?.response?.data?.isRecoverable;

      if (isRecoverable) {
        // Invalid refresh token - let UI show message and wait for page refresh
        // Stop the expiration watcher since session is ending
        stopTokenExpirationWatcher();

        // Don't redirect yet, throw error to stop the request
        throw new Error("Invalid refresh token - please refresh the page");
      }

      // Refresh failed - redirect to login
      // Stop the expiration watcher since session is ending
      stopTokenExpirationWatcher();

      setTimeout(() => {
        window.location.replace("/");
      }, 2000);

      throw error;
    }

    // Use global error handler for all other errors
    // Skip toast for auth errors as they're handled above
    const isSkipToast = isAuthError(error) && originalConfig._retry;

    handleApiError(error, {
      showToast: !isSkipToast,
      logError: true,
    });

    throw error;
  },
);

export default PrivateApi;
