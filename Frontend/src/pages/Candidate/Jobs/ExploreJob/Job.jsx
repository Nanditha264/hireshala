import OpportunityBrowse from "../../Internships/ExploreInternship/components/OpportunityBrowse";
import { JOB_OPENINGS, JOB_FILTERS } from "./data/JobOpenings";
import { useJobs } from "../../../../features/jobs/hooks/useJobs";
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

export default function Job() {
  const { allJobs } = useJobs();
  const validMockJobs = JOB_OPENINGS.filter((item) => !isDeadlineExpired(item));
  const rawItemsToDisplay = Array.isArray(allJobs) && allJobs.length > 0
    ? allJobs.filter((item) => !isDeadlineExpired(item))
    : validMockJobs;
  const itemsToDisplay = rawItemsToDisplay.filter((item) => !isManagedOpportunity(item));

  return (
    <OpportunityBrowse
      type="job"
      items={itemsToDisplay}
      filters={JOB_FILTERS}
      navigatePath="/student/opportunities/explore-job"
      searchFields={["title", "company", "location", "workMode", "experience", "compensation", "package"]}
    />
  );
}