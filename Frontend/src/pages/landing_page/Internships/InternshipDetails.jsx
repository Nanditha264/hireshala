import { getPublicInternshipById } from "../../../services/internship/publicInternshipService";
import OpportunityDetailsLayout from "../../../components/layout/OpportunityDetailsLayout/OpportunityDetailsLayout";
import useOpportunityDetails from "../../../hooks/useOpportunityDetails";

export default function InternshipDetails() {
  const { opportunity, isLoading } = useOpportunityDetails({
    type: "internship",
    fetchFn: getPublicInternshipById,
  });

  return (
    <OpportunityDetailsLayout
      opportunity={opportunity}
      type="internship"
      isLoading={isLoading}
    />
  );
}
