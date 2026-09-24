import { useOpportunities } from "../../../hooks/useOpportunities";
import { mockJobs } from "../mock/jobs";

export function useJobs() {
  const result = useOpportunities({ mockData: mockJobs });
  return {
    ...result,
    visibleJobs: result.visibleOpportunities,
    allJobs: result.allOpportunities,
  };
}
