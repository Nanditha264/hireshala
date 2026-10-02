import  { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import StudentOpportunityListPage from "../Internships/StudentOpportunityListPage";
import { JOBS_SEO } from "../Internships/opportunitySeo";

import { isManagedOpportunity } from "../../../utils/helper/opportunityFormatter";

export default function StudentJobOpenings() {
  const navigate = useNavigate();
  const { visibleJobs, ...rest } = useJobs();

  const nonManagedJobs = useMemo(() => {
    return (visibleJobs || []).filter((item) => !isManagedOpportunity(item));
  }, [visibleJobs]);

  return (
    <StudentOpportunityListPage
      {...rest}
      seo={JOBS_SEO}
      heroTitle="Discover Opportunities That Match Your Goals!"
      heroSubtitle="Pathway to Top Opportunities."
      type="job"
      items={nonManagedJobs}
      emptyTitle="No jobs found"
      onCardClick={(opportunity) => {
        const oppId = opportunity?._id || opportunity?.id || opportunity?.slug;
        navigate(oppId ? `/student/opportunities/job/${oppId}` : "/student/opportunities/job", {
          state: { selectedSlug: oppId },
        });
      }}
    />
  );
}