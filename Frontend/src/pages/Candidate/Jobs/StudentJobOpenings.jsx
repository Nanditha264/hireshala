import React from "react";
import { useNavigate } from "react-router-dom";
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import StudentOpportunityListPage from "../Internships/StudentOpportunityListPage";
import { JOBS_SEO } from "../Internships/opportunitySeo";

export default function StudentJobOpenings() {
  const navigate = useNavigate();
  const { visibleJobs, ...rest } = useJobs();

  return (
    <StudentOpportunityListPage
      {...rest}
      seo={JOBS_SEO}
      heroTitle="Discover Opportunities That Match Your Goals!"
      heroSubtitle="Pathway to Top Opportunities."
      type="job"
      items={visibleJobs}
      emptyTitle="No jobs found"
      onCardClick={(opportunity) =>
        navigate("/student/opportunities/explore-job", {
          state: { selectedSlug: opportunity?.slug },
        })
      }
    />
  );
}