import React from "react";
import { useNavigate } from "react-router-dom";
import { useInternships } from "../../../features/internships/hooks/useInternships";
import StudentOpportunityListPage from "./StudentOpportunityListPage";
import { INTERNSHIPS_SEO } from "./opportunitySeo";

export default function StudentInternshipList() {
  const navigate = useNavigate();
  const { visibleInternships, ...rest } = useInternships();

  return (
    <StudentOpportunityListPage
      {...rest}
      seo={INTERNSHIPS_SEO}
      heroTitle="Explore Opportunities Tailored to you"
      heroSubtitle="Discover internship opportunities that help you apply your knowledge in real-world environments."
      type="internship"
      items={visibleInternships}
      emptyTitle="No internships found"
      onCardClick={(opportunity) =>
        navigate("/student/opportunities/explore-opprtunity", {
          state: { selectedSlug: opportunity?.slug },
        })
      }
    />
  );
}