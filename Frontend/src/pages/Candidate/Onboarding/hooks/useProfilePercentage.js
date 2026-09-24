import { useEffect, useState } from "react";
import { getCandidateProfile } from "../../../../services/candidate/candidateServices";

/**
 * Custom hook to fetch and manage profile completion percentage
 * Eliminates duplicate fetching logic across onboarding pages
 */
export const useProfilePercentage = () => {
  const [percentage, setPercentage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPercentage = async () => {
      try {
        const response = await getCandidateProfile();
        if (response.success) {
          setPercentage(response.data?.profileCompletionPercentage || 0);
        }
      } catch (error) {
        console.error("Failed to fetch profile percentage:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPercentage();
  }, []);

  return { percentage, setPercentage, isLoading };
};
