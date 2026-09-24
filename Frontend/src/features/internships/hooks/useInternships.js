import { useOpportunities } from "../../../hooks/useOpportunities";
import { mockInternships } from "../mock/internships";
import { getPublicInternships } from "../../../services/internship/publicInternshipService";

export function useInternships() {
  const result = useOpportunities({
    mockData: mockInternships,
    fetchFn: getPublicInternships,
  });

  return {
    ...result,
    visibleInternships: result.visibleOpportunities,
    allInternships: result.allOpportunities,
  };
}
