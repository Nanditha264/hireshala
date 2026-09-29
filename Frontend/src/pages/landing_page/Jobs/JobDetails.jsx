import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { mockJobs } from "../../../features/jobs/mock/jobs";
import OpportunityDetailsLayout from "../../../components/layout/OpportunityDetailsLayout/OpportunityDetailsLayout";
import {getPublicJobById} from "../../../services/jobs/publicJobService";
import { buildOpportunityObject, isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

export default function JobDetails() {
  const { slug } = useParams();
  const location = useLocation();
  const [liveJob, setLiveJob] = useState(null);

  useEffect(() => {
    const isValidSlug = Boolean(slug && /^[0-9a-fA-F]{24}$/.test(slug));
    if (!isValidSlug) return;

    let isMounted = true;
    getPublicJobById(slug).then((res) => {
      if (!isMounted) return;
      const j = res.data?.data?.data || res.data?.data || res.data;
      if (res.success && j && (j._id || j.title)) {
        if ((j.status && j.status !== "PUBLISHED") || isDeadlineExpired(j)) return;
        setLiveJob(buildOpportunityObject(j, slug, "job"));
      }
    });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const fallbackJob = mockJobs.find((item) => item.slug === slug || String(item.id) === String(slug) || item._id === slug);
  const rawJobData = liveJob || location.state?.jobData || fallbackJob;
  const jobData = (rawJobData && !isDeadlineExpired(rawJobData)) ? rawJobData : null;

  return <OpportunityDetailsLayout opportunity={jobData} type="job" />;
}
