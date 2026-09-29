import OpportunityBrowse from "./components/OpportunityBrowse";
import { INTERNSHIPS, FILTERS } from "./data/Internships";
import { useInternships } from "../../../../features/internships/hooks/useInternships";
import { isDeadlineExpired } from "../../../../utils/helper/opportunityFormatter";

function isManagedOpportunity(item) {
  if (!item) return false;
  const comp = typeof item.company === "string" ? item.company.toLowerCase() : "";
  const badgeLower = typeof item.badge === "string" ? item.badge.toLowerCase() : "";
  return (
    item.isManaged === true ||
    item.badge === "Managed by HireShala" ||
    item.badge === "MANAGED" ||
    badgeLower.includes("managed") ||
    item.postedBy === "HireShala" ||
    item.postedByType === "MANAGED_BY_HIRESHALA" ||
    item.rawJob?.postedByType === "MANAGED_BY_HIRESHALA" ||
    comp.includes("hireshala")
  );
}

export default function InternshipsBrowse() {
  const { allInternships } = useInternships();
  const validMockInternships = INTERNSHIPS.filter((item) => !isDeadlineExpired(item));
  const rawItemsToDisplay = Array.isArray(allInternships) && allInternships.length > 0
    ? allInternships.filter((item) => !isDeadlineExpired(item))
    : validMockInternships;
  const itemsToDisplay = rawItemsToDisplay.filter((item) => !isManagedOpportunity(item));

  return (
    <OpportunityBrowse
      type="internship"
      items={itemsToDisplay}
      filters={FILTERS}
      navigatePath="/student/opportunities/explore-opprtunity"
      heroTitle="Discover Opportunities That Match Your Goals!"
      heroSubtitle="Pathway to Top Opportunities."
      searchFields={["title", "company", "location", "workMode", "stipend", "duration"]}
    />
  );
}