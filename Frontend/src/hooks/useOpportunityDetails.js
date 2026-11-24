import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { buildOpportunityObject, isDeadlineExpired } from "../utils/helper/opportunityFormatter";

/**
 * Reusable hook to fetch, parse, and format public opportunity details (Jobs, Internships).
 * Handles:
 * - Route slug/id resolution
 * - Asynchronous API fetching with unmount cancellation
 * - Published status and deadline expiration checks
 * - History state fallback
 */
export function useOpportunityDetails({ type = "internship", fetchFn }) {
  const { slug, id } = useParams();
  const location = useLocation();
  const activeSlug = slug || id;

  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!activeSlug) {
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);
    setData(null);

    fetchFn(activeSlug)
      .then((res) => {
        if (!isMounted) return;
        const item =
          res?.data?.data?.data ||
          res?.data?.data?.job ||
          res?.data?.data?.internship ||
          res?.data?.data ||
          res?.data;

        if (
          res?.success &&
          item &&
          (item._id || item.title) &&
          !(item.status && item.status !== "PUBLISHED") &&
          !isDeadlineExpired(item)
        ) {
          setData(buildOpportunityObject(item, activeSlug, type));
        }
      })
      .catch(() => {
        if (isMounted) setData(null);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeSlug, type, fetchFn]);

  const rawData =
    data ||
    location.state?.opportunity ||
    (type === "job" ? location.state?.jobData : undefined);
  const opportunity = rawData && !isDeadlineExpired(rawData) ? rawData : null;

  return { opportunity, isLoading, slug: activeSlug };
}

export default useOpportunityDetails;

