import OpportunityBrowse from "../../Internships/ExploreInternship/components/OpportunityBrowse";
import { JOB_FILTERS } from "./data/JobOpenings";
import { useJobs } from "../../../../features/jobs/hooks/useJobs";
import { isDeadlineExpired, isManagedOpportunity } from "../../../../utils/helper/opportunityFormatter";

export default function Job() {
  const { allJobs, isLoading, error } = useJobs();
  const rawItemsToDisplay = Array.isArray(allJobs)
    ? allJobs.filter((item) => !isDeadlineExpired(item))
    : [];
  const itemsToDisplay = rawItemsToDisplay.filter((item) => !isManagedOpportunity(item));

  return (
    <OpportunityBrowse
      type="job"
      items={itemsToDisplay}
      isLoading={isLoading}
      error={error}
      filters={JOB_FILTERS}
      navigatePath="/student/opportunities/job"
      searchFields={["title", "company", "location", "workMode", "experience", "compensation", "package"]}
    />
  );
}