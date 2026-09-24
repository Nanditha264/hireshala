import { useCallback } from "react";
import {
  handleApiError,
  isValidationError,
  isAuthError,
  isPermissionError,
  isNetworkError,
  isServerError,
} from "../utils/error/errorHandler";

/**
 * Custom hook for handling API errors in components
 * Provides programmatic error handling with options to suppress toast, customize messages, etc.
 *
 * Usage:
 * const { handleError, isValidationError: checkValid } = useApiError();
 *
 * try {
 *   const response = await someApi();
 * } catch (error) {
 *   const errorInfo = handleError(error, { showToast: false });
 *   if (checkValid(error)) {
 *     // Handle validation error
 *   }
 * }
 */
export function useApiError() {
  const handleError = useCallback((error, options = {}) => {
    return handleApiError(error, {
      showToast: true,
      logError: true,
      ...options,
    });
  }, []);

  return {
    handleError,
    isValidationError,
    isAuthError,
    isPermissionError,
    isNetworkError,
    isServerError,
  };
}

export default useApiError;
