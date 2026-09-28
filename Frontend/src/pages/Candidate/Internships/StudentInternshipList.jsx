import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useInternships } from "../../../features/internships/hooks/useInternships";
import StudentOpportunityListPage from "./StudentOpportunityListPage";
import { INTERNSHIPS_SEO } from "./opportunitySeo";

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

export default function StudentInternshipList() {
  const navigate = useNavigate();
  const { visibleInternships, ...rest } = useInternships();

  const nonManagedInternships = useMemo(() => {
    return (visibleInternships || []).filter((item) => !isManagedOpportunity(item));
  }, [visibleInternships]);

  return (
    <StudentOpportunityListPage
      {...rest}
      seo={INTERNSHIPS_SEO}
      heroTitle="Explore Opportunities Tailored to you"
      heroSubtitle="Discover internship opportunities that help you apply your knowledge in real-world environments."
      type="internship"
      items={nonManagedInternships}
      emptyTitle="No internships found"
      onCardClick={(opportunity) =>
        navigate("/student/opportunities/explore-opprtunity", {
          state: { selectedSlug: opportunity?.slug },
        })
      }
    />
  );
}