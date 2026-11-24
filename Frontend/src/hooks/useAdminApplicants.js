import { useState, useEffect, useMemo, useCallback } from "react";

/**
 * Loads the real applicants of one job/internship for an admin Applications popup.
 * Nothing is faked: while loading or after a failure the list is empty.
 *
 * @param {boolean} isOpen - fetch only while the popup is open
 * @param {string} id - job / internship id
 * @param {(id: string) => Promise<{success: boolean, data?: any, message?: string}>} fetcher
 */
export default function useAdminApplicants({ isOpen, id, fetcher }) {
  const [reloadToken, setReloadToken] = useState(0);
  const [result, setResult] = useState({ key: null, applicants: [], summary: null, error: "" });

  const requestKey = isOpen && id ? `${id}|${reloadToken}` : null;

  useEffect(() => {
    if (!requestKey) return undefined;
    let cancelled = false;

    fetcher(id).then((res) => {
      if (cancelled) return;
      if (res.success) {
        const data = res.data?.data || {};
        setResult({
          key: requestKey,
          applicants: data.applicants || [],
          summary: data.summary || null,
          error: "",
        });
      } else {
        setResult({
          key: requestKey,
          applicants: [],
          summary: null,
          error: res.message || "Failed to load applicants",
        });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [requestKey, id, fetcher]);

  const isCurrent = Boolean(requestKey) && result.key === requestKey;
  const applicants = useMemo(() => (isCurrent ? result.applicants : []), [isCurrent, result]);
  const reload = useCallback(() => setReloadToken((n) => n + 1), []);

  const summary = isCurrent ? result.summary : null;
  const counts = {
    total: summary?.total ?? applicants.length,
    selected: summary?.selected ?? 0,
    rejected: summary?.rejected ?? 0,
    pending: summary?.pending ?? 0,
  };

  return {
    applicants,
    counts,
    summary,
    isLoading: Boolean(requestKey) && !isCurrent,
    error: isCurrent ? result.error : "",
    reload,
  };
}
