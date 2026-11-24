import { useEffect, useState, useCallback } from "react";
import { loadReviewJobs, loadReviewInternships } from "./underReviewLoaders";

/**
 * Loads the jobs and internships waiting for an admin decision.
 * `setJobs` / `setInternships` let the page update a row after a status change.
 */
export default function useReviewQueue() {
  const [jobs, setJobs] = useState([]);
  const [internships, setInternships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    void Promise.all([loadReviewJobs(), loadReviewInternships()]).then(([jobResult, internshipResult]) => {
      if (cancelled) return;
      setJobs(jobResult.items);
      setInternships(internshipResult.items);
      setLoadError(jobResult.error || internshipResult.error);
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setLoadError("");
    setAttempt((n) => n + 1);
  }, []);

  return { jobs, setJobs, internships, setInternships, isLoading, loadError, retry };
}
