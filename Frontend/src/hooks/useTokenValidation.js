import { useEffect } from "react";
import { tokenStorage } from "../utils/helper/tokenStorage";
import { getPayload } from "../utils/helper/jwtservice";

/**
 * Hook to validate token on component mount
 * 
 * NOTE: This hook does NOT remove expired tokens or redirect.
 * The PrivateApi interceptor handles token refresh automatically on the first request.
 * This hook is kept for logging/debugging purposes only.
 */
export const useTokenValidation = () => {
  useEffect(() => {
    const validateToken = async () => {
      try {
        const token = tokenStorage.getToken();
        console.log("🔐 Token validation hook running...");
        console.log("Token exists:", !!token);
        
        if (!token) {
          console.log("No token found");
          return;
        }

        const { valid, expired } = getPayload(token);
        console.log("Token check - valid:", valid, "expired:", expired);

        if (valid && expired) {
          console.log("⚠️ Token is EXPIRED - will be refreshed on next API request");
          // DO NOT remove token or redirect here!
          // Let the PrivateApi interceptor handle the refresh automatically
        } else if (valid && !expired) {
          console.log("✅ Token is still valid");
        } else {
          console.log("❌ Token is invalid");
          // Even invalid tokens should be cleaned up by the PrivateApi interceptor
          // when it attempts to use them and gets a 401
        }
      } catch (err) {
        console.error("Token validation error:", err);
      }
    };

    validateToken();
  }, []);
};
