import OpportunityBrowse from "./components/OpportunityBrowse";
import { FILTERS } from "./data/Internships";
import { useInternships } from "../../../../features/internships/hooks/useInternships";
import { isDeadlineExpired, isManagedOpportunity } from "../../../../utils/helper/opportunityFormatter";

export default function InternshipsBrowse() {
  const { allInternships, isLoading, error } = useInternships();
  const rawItemsToDisplay = Array.isArray(allInternships)
    ? allInternships.filter((item) => !isDeadlineExpired(item))
    : [];
  const itemsToDisplay = rawItemsToDisplay.filter((item) => !isManagedOpportunity(item));

  return (
    <OpportunityBrowse
      type="internship"
      items={itemsToDisplay}
      isLoading={isLoading}
      error={error}
      filters={FILTERS}
      navigatePath="/student/opportunities/internship"
      heroTitle="Discover Opportunities That Match Your Goals!"
      heroSubtitle="Pathway to Top Opportunities."
      searchFields={["title", "company", "location", "workMode", "stipend", "duration"]}
    />
  );
}