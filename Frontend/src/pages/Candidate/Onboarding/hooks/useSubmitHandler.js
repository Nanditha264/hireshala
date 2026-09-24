import { useState } from "react";
import toast from "react-hot-toast";

/**
 * Custom hook to handle form submission with API calls
 * Encapsulates error handling, loading state, and percentage update logic
 */
export const useSubmitHandler = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (apiCall, onSuccess, onError) => {
    try {
      setIsLoading(true);
      const response = await apiCall();

      if (response.success) {
        toast.success(response.message || onSuccess.message);
        if (onSuccess.callback) {
          onSuccess.callback(response.data);
        }
      } else {
        toast.error(response.message || "Operation failed");
        if (onError) {
          onError(response);
        }
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "An error occurred";
      toast.error(errorMessage);
      if (onError) {
        onError(error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, handleSubmit };
};
