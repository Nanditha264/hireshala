import { useEffect } from "react";
import { formDataStorage } from "../../../../utils/helper/storageHelper";

/**
 * Custom hook to auto-save form data to localStorage
 * Eliminates duplicate useEffect patterns across form pages
 */
export const useFormAutoSave = (key, data) => {
  useEffect(() => {
    if (data && Object.keys(data).length > 0) {
      formDataStorage.save(key, data);
    }
  }, [key, data]);
};
