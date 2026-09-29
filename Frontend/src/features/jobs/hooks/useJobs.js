import { useOpportunities } from "../../../hooks/useOpportunities";
import { mockJobs } from "../mock/jobs";

export function useJobs(options = {}) {
  const { excludeManaged = true, ...rest } = options;
  const result = useOpportunities({ mockData: [], excludeManaged, ...rest });
  return {
    ...result,
    visibleJobs: result.visibleOpportunities,
    allJobs: result.allOpportunities,
  };
}
