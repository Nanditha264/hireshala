import OpportunityBrowse from "../../Internships/ExploreInternship/components/OpportunityBrowse";
import { JOB_OPENINGS, JOB_FILTERS } from "./data/JobOpenings";
import { useJobs } from "../../../../features/jobs/hooks/useJobs";
import { isDeadlineExpired } from "../../../../utils/helper/opportunityFormatter";

export default function Job() {
  const { allJobs } = useJobs();
  const validMockJobs = JOB_OPENINGS.filter((item) => !isDeadlineExpired(item));
  const itemsToDisplay = Array.isArray(allJobs) && allJobs.length > 0 ? allJobs : validMockJobs;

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