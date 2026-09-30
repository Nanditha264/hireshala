import { useCallback } from "react";
import {
  handleApiError,
  isValidationError,
  isAuthError,
  isPermissionError,
  isNetworkError,
  isServerError,
} from "../utils/error/errorHandler";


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
