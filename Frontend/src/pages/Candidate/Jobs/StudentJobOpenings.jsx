import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import StudentOpportunityListPage from "../Internships/StudentOpportunityListPage";
import { JOBS_SEO } from "../Internships/opportunitySeo";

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
      onCardClick={(opportunity) =>
        navigate("/student/opportunities/explore-job", {
          state: { selectedSlug: opportunity?.slug },
        })
      }
    />
  );
}