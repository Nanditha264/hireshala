import OpportunityBrowse from "./components/OpportunityBrowse";
import { INTERNSHIPS, FILTERS } from "./data/Internships";
import { useInternships } from "../../../../features/internships/hooks/useInternships";
import { isDeadlineExpired } from "../../../../utils/helper/opportunityFormatter";

export default function InternshipsBrowse() {
  const { allInternships } = useInternships();
  const validMockInternships = INTERNSHIPS.filter((item) => !isDeadlineExpired(item));
  const itemsToDisplay = Array.isArray(allInternships) && allInternships.length > 0 ? allInternships : validMockInternships;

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