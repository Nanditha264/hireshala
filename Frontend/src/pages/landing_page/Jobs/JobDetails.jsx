import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import OpportunityDetailsLayout from "../../../components/layout/OpportunityDetailsLayout/OpportunityDetailsLayout";
import { getPublicJobById } from "../../../services/jobs/publicJobService";
import { buildOpportunityObject, isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

export default function JobDetails() {
  const { slug } = useParams();
  const location = useLocation();
  const [liveJob, setLiveJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  const isValidSlug = Boolean(
    slug && /^[0-9a-fA-F]{24}$/.test(slug)
  );

  if (!isValidSlug) {
    setIsLoading(false);
    return;
  }

  let isMounted = true;

  setIsLoading(true);
  setLiveJob(null);

  getPublicJobById(slug)
    .then((res) => {
      if (!isMounted) return;

      const j = res.data?.data?.data || res.data?.data || res.data;

      if (
        res.success &&
        j &&
        (j._id || j.title) &&
        !(j.status && j.status !== "PUBLISHED") &&
        !isDeadlineExpired(j)
      ) {
        setLiveJob(buildOpportunityObject(j, slug, "job"));
      }
    })
    .catch(() => {
      if (isMounted) {
        setLiveJob(null);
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

  const rawJobData = liveJob || location.state?.jobData;
  const jobData = (rawJobData && !isDeadlineExpired(rawJobData)) ? rawJobData : null;

  return (
  <OpportunityDetailsLayout
    opportunity={jobData}
    type="job"
    isLoading={isLoading}
  />
);
}
