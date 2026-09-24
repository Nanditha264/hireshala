import { useCallback } from "react";
import { formDataStorage } from "../../../utils/helper/storageHelper";

/**
 * Custom hook to load saved form data from localStorage
 * Eliminates duplicate data loading logic across form pages
 */
export const useLoadFormData = (key, defaultValues) => {
  return useCallback(() => {
    const savedData = formDataStorage.get(key);
    if (!savedData) return defaultValues;

    try {
      // Return both saved data and defaults merged
      return { ...defaultValues, ...savedData };
    } catch (error) {
      console.error(`Failed to load form data for key "${key}":`, error);
      return defaultValues;
    }
  }, [key, defaultValues]);
};
