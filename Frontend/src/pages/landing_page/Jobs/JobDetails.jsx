import OpportunityDetailsLayout from "../../../components/layout/OpportunityDetailsLayout/OpportunityDetailsLayout";
import { getPublicJobById } from "../../../services/jobs/publicJobService";
import useOpportunityDetails from "../../../hooks/useOpportunityDetails";

export default function JobDetails() {
  const { opportunity, isLoading } = useOpportunityDetails({
    type: "job",
    fetchFn: getPublicJobById,
  });

  return (
    <OpportunityDetailsLayout
      opportunity={opportunity}
      type="job"
      isLoading={isLoading}
    />
  );
}
