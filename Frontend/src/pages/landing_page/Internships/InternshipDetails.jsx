import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPublicInternshipById } from "../../../services/internship/publicInternshipService";
import OpportunityDetailsLayout from "../../../components/layout/OpportunityDetailsLayout/OpportunityDetailsLayout";
import { buildOpportunityObject, isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

export default function InternshipDetails() {
  const { slug } = useParams();
  const [internshipData, setInternshipData] = useState(null);
const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
  if (!slug) {
    setIsLoading(false);
    return;
  }

  let isMounted = true;

  setIsLoading(true);
  setInternshipData(null);

  getPublicInternshipById(slug)
    .then((res) => {
      if (!isMounted) return;

      const item = res.data?.data?.data || res.data?.data || res.data;

      if (
        res.success &&
        item &&
        (item._id || item.title) &&
        !(item.status && item.status !== "PUBLISHED") &&
        !isDeadlineExpired(item)
      ) {
        setInternshipData(
          buildOpportunityObject(item, slug, "internship")
        );
      }
    })
    .catch(() => {
      if (isMounted) {
        setInternshipData(null);
      }
    })
    .finally(() => {
      if (isMounted) {
        setIsLoading(false);
      }
    });

  return () => {
    isMounted = false;
  };
}, [slug]);

  const rawInternship = internshipData;
  const internship = (rawInternship && !isDeadlineExpired(rawInternship)) ? rawInternship : null;

  return (
  <OpportunityDetailsLayout
    opportunity={internship}
    type="internship"
    isLoading={isLoading}
  />
);
}