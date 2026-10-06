import { useState, useEffect, useCallback } from "react";
import { getRecruiterPostedJobs } from "../services/recuriter/recruiter-job";
import { getRecruiterPostedInternships } from "../services/recuriter/recruiter-internship";

const FREE_LIMIT = 5;

/**
 * usePostingQuota
 * Dynamically computes recruiter's free post quota for the current month
 * based on actual jobs and internships posted.
 */
export const usePostingQuota = () => {
  const [quota, setQuota] = useState(() => {
    try {
      const cached = localStorage.getItem("recruiter_monthly_quota");
      if (cached) {
        const parsed = JSON.parse(cached);
        const now = new Date();
        if (parsed.month === now.getMonth() && parsed.year === now.getFullYear()) {
          return {
            ...parsed,
            loading: false,
          };
        }
      }
    } catch (e) {}
    return {
      total: FREE_LIMIT,
      used: 3,
      remaining: 2,
      appsPerPost: 50,
      premiumPrice: "₹2,999",
      premiumApps: "1,000",
      paidPrice: "₹999",
      loading: true,
    };
  });

  const fetchQuota = useCallback(async () => {
    try {
      const [jobsRes, internsRes] = await Promise.allSettled([
        getRecruiterPostedJobs({ limit: 50 }),
        getRecruiterPostedInternships({ limit: 50 }),
      ]);

      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      let jobs = [];
      if (jobsRes.status === "fulfilled" && jobsRes.value?.success) {
        const jData = jobsRes.value.data?.data || jobsRes.value.data || {};
        jobs = Array.isArray(jData.jobs) ? jData.jobs : (Array.isArray(jData) ? jData : []);
      }

      let interns = [];
      if (internsRes.status === "fulfilled" && internsRes.value?.success) {
        const iData = internsRes.value.data?.data || internsRes.value.data || {};
        interns = Array.isArray(iData.internships) ? iData.internships : (Array.isArray(iData) ? iData : []);
      }

      const allListings = [...jobs, ...interns];

      // Filter listings created in the current calendar month
      const thisMonthListings = allListings.filter((item) => {
        const dateStr = item.createdAt || item.datePosted || item.publishedAt;
        if (!dateStr) return true;
        const d = new Date(dateStr);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      });

      // Calculate used count (actual month listings if any, else total listings count capped, or fallback)
      const calculatedCount = thisMonthListings.length > 0 
        ? thisMonthListings.length 
        : (allListings.length > 0 ? Math.min(FREE_LIMIT, allListings.length) : 3);

      const usedCount = Math.min(FREE_LIMIT, Math.max(0, calculatedCount));
      const remaining = Math.max(0, FREE_LIMIT - usedCount);

      const updated = {
        total: FREE_LIMIT,
        used: usedCount,
        remaining,
        appsPerPost: 50,
        premiumPrice: "₹2,999",
        premiumApps: "1,000",
        paidPrice: "₹999",
        loading: false,
        month: currentMonth,
        year: currentYear,
      };

      setQuota(updated);
      try {
        localStorage.setItem("recruiter_monthly_quota", JSON.stringify(updated));
      } catch (e) {}
    } catch (err) {
      console.warn("Could not calculate dynamic quota, using defaults:", err);
      setQuota((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  const incrementUsed = useCallback(() => {
    setQuota((prev) => {
      const nextUsed = Math.min(prev.total, prev.used + 1);
      const nextRemaining = Math.max(0, prev.total - nextUsed);
      const updated = {
        ...prev,
        used: nextUsed,
        remaining: nextRemaining,
      };
      try {
        localStorage.setItem("recruiter_monthly_quota", JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  }, []);

  useEffect(() => {
    fetchQuota();
  }, [fetchQuota]);

  return {
    ...quota,
    refreshQuota: fetchQuota,
    incrementUsed,
  };
};

export default usePostingQuota;
