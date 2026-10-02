import  { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useInternships } from "../../../features/internships/hooks/useInternships";
import StudentOpportunityListPage from "./StudentOpportunityListPage";
import { INTERNSHIPS_SEO } from "./opportunitySeo";

import { isManagedOpportunity } from "../../../utils/helper/opportunityFormatter";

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
      onCardClick={(opportunity) => {
        const oppId = opportunity?._id || opportunity?.id || opportunity?.slug;
        navigate(oppId ? `/student/opportunities/internship/${oppId}` : "/student/opportunities/internship", {
          state: { selectedSlug: oppId },
        });
      }}
    />
  );
}