import { useOpportunities } from "../../../hooks/useOpportunities";
import { mockInternships } from "../mock/internships";
import { getPublicInternships } from "../../../services/internship/publicInternshipService";

export function useInternships(options = {}) {
  const { excludeManaged = true, ...rest } = options;
  const result = useOpportunities({
    mockData: [],
    fetchFn: getPublicInternships,
    excludeManaged,
    ...rest,
  });

  return {
    ...result,
    visibleInternships: result.visibleOpportunities,
    allInternships: result.allOpportunities,
  };
}
