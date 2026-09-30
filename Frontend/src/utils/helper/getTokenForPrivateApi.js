import ApiResponseMessage from "./apiResponseMessage";
import { tokenStorage } from "./tokenStorage";
import API from "../api";
import toast from "react-hot-toast";
import { HttpStatusCode } from "axios";

const isValidToken = (token) => {
  if (typeof token !== "string") {
    return false;
  }
  const jwtPattern = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;
  return jwtPattern.test(token) && token.length < 10000;
};

let refreshPromise = null;
/**
 * Check if token was marked as expired in previous session and show reactivation toast
 * This should be called once on app initialization after a successful token refresh
 */

function checkAndShowReactivationToast() {
  try {
    const wasExpired = sessionStorage.getItem("tokenExpiredFlag");
    if (wasExpired === "true") {
      // Clear the flag immediately to prevent re-showing on next reload
      sessionStorage.removeItem("tokenExpiredFlag");

      // Show reactivation toast with stable ID
      toast.success("token reactivated", {
        id: "token-reactivated-toast",
        duration: 4000,
        position: "top-right",
      });

      console.log("[TokenRefresh] Token reactivated after previous expiration");
    }
  } catch (err) {
    console.warn("[TokenRefresh] Failed to check/clear expired flag:", err);
  }
}

/**
 * Clear the token expired flag (called on logout or token removal)
 */
export function clearTokenExpiredFlag() {
  try {
    sessionStorage.removeItem("tokenExpiredFlag");
  } catch (err) {
    console.warn("[TokenRefresh] Failed to clear expired flag:", err);
  }
}

async function getTokenForPrivateApi() {
  try {
    console.log("[getTokenForPrivateApi] 🔑 Function called!");

    const token = tokenStorage.getToken();
    console.log(
      "[getTokenForPrivateApi] Token from storage:",
      token ? "EXISTS" : "NULL",
    );

    const { valid, expired } = tokenStorage.getPayload(token);
    console.log("[getTokenForPrivateApi] Token status:", { valid, expired });

    // Check if token was marked as expired in a previous session
    const wasExpiredBefore =
      sessionStorage.getItem("tokenExpiredFlag") === "true";
    console.log(
      "[getTokenForPrivateApi] Was expired in previous session:",
      wasExpiredBefore,
    );

    if (valid && !expired && !wasExpiredBefore) {
      console.log(
        "[getTokenForPrivateApi] ✅ Token is valid and not expired - using it",
      );
      // Token is still valid and wasn't expired before
      return ApiResponseMessage.success({ token });
    }

    if (valid && (expired || wasExpiredBefore)) {
      if (wasExpiredBefore) {
        console.log(
          "[getTokenForPrivateApi] 🔄 Token was expired before - forcing refresh to show reactivation toast",
        );
      } else {
        console.log(
          "[getTokenForPrivateApi] ⏰ Token is EXPIRED - attempting refresh...",
        );
      }

      if (refreshPromise) {
        console.log("⏳ Refresh already in progress - waiting...");
        return refreshPromise;
      }
      refreshPromise = (async () => {
        try {
          const response = await API.post(
            "/auth/refresh-token",
            {},
            {
              withCredentials: true,
            },
          );
          const newToken = response.data?.data?.accessToken;
          if (!isValidToken(newToken)) {
            tokenStorage.removeToken();
            return ApiResponseMessage.err({
              status: HttpStatusCode.Unauthorized,
              message: "Invalid Token received from server",
              response: { data: { code: "INVALID_TOKEN" } },
            });
          }

          // Update token silently (no toast)
          tokenStorage.setToken(newToken);

          // Check if this refresh is happening after a page reload following token expiration
          // If so, show the "token reactivated" toast
          checkAndShowReactivationToast();

          return ApiResponseMessage.success({ token: newToken });
        } catch (refreshErr) {
          console.error("Token refresh error:", refreshErr.response?.data);

          // Clear the expired flag since refresh failed - no reactivation possible
          try {
            sessionStorage.removeItem("tokenExpiredFlag");
          } catch (err) {
            // Ignore
          }

          // Extract the specific error code from the server response
          const errorCode = refreshErr.response?.data?.code;

          // Check if it's an invalid/expired refresh token specifically
          if (
            errorCode === "REFRESH_TOKEN_INVALID" ||
            errorCode === "REFRESH_TOKEN_EXPIRED"
          ) {
            // Remove token to break infinite refresh loop on subsequent requests
            tokenStorage.removeToken();

            toast.error(
              "Your session has expired. Please log in again.",
              { id: "session-expired-toast" }
            );
            return ApiResponseMessage.err({
              status: HttpStatusCode.Unauthorized,
              message: "Invalid refresh token",
              response: {
                data: {
                  code: "REFRESH_TOKEN_INVALID",
                },
              },
            });
          }

          // Other refresh errors - immediate logout
          tokenStorage.removeToken();
          toast.error("Your session has expired. Please log in again.", {
            id: "session-expired-login-toast",
          });
          return ApiResponseMessage.err({
            status: HttpStatusCode.Unauthorized,
            message: "Failed to refresh token",
            response: { data: { code: "REFRESH_FAILED" } },
          });
        } finally {
          refreshPromise = null;
        }
      })();

      return refreshPromise;
    }
    tokenStorage.removeToken();
    return ApiResponseMessage.err({
      status: HttpStatusCode.Unauthorized,
      message: "Invalid Token",
      response: { data: { code: "INVALID_TOKEN" } },
    });
  } catch (err) {
    toast.error("An error occurred with your session. Please log in again.", {
      id: "session-error-toast",
    });
    return ApiResponseMessage.err(err);
  }
}

export default getTokenForPrivateApi;
