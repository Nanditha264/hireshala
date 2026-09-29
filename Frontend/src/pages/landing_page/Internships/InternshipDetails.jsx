import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { mockInternships } from "../../../features/internships/mock/internships";
import { getPublicInternshipById } from "../../../services/internship/publicInternshipService";
import OpportunityDetailsLayout from "../../../components/layout/OpportunityDetailsLayout/OpportunityDetailsLayout";
import { buildOpportunityObject, isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

export default function InternshipDetails() {
  const { slug } = useParams();
  const [internshipData, setInternshipData] = useState(null);

  useEffect(() => {
    if (!slug) return;
    let isMounted = true;

    getPublicInternshipById(slug).then((res) => {
      if (!isMounted) return;
      const item = res.data?.data?.data || res.data?.data || res.data;
      if (res.success && item && (item._id || item.title)) {
        if ((item.status && item.status !== "PUBLISHED") || isDeadlineExpired(item)) return;
        setInternshipData(buildOpportunityObject(item, slug, "internship"));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const fallback = mockInternships.find((item) => item.slug === slug || String(item.id) === String(slug) || item._id === slug);
  const rawInternship = internshipData || fallback;
  const internship = (rawInternship && !isDeadlineExpired(rawInternship)) ? rawInternship : null;

  return <OpportunityDetailsLayout opportunity={internship} type="internship" />;
}