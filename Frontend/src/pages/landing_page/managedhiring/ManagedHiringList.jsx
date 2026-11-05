import React, { useState, useMemo, useCallback } from "react";
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import { useInternships } from "../../../features/internships/hooks/useInternships";
import { useSEO } from "../../../hooks/useSEO";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import OpportunityCard from "../../../components/cards/OpportunityCard/OpportunityCard";
import SkeletonCard from "../../../components/cards/InternshipCard/SkeletonCard";
import ManagedHiringBanner from "../../Candidate/managedhiring/ManagedHiringBanner";
import OpportunitySearch from "../../../components/cards/OpportunityCard/OpportunitySearch";
import { isDeadlineExpired, isManagedOpportunity } from "../../../utils/helper/opportunityFormatter";

const MANAGED_TABS = ["All Internships", "All Jobs", "Remote", "Hybrid", "Onsite"];

export default function ManagedHiringList() {
  const { allJobs, isLoading: jobsLoading } = useJobs({ excludeManaged: false });
  const { allInternships, isLoading: intLoading } = useInternships({ excludeManaged: false });

  const [searchVal, setSearchVal] = useState("");
  const [workMode, setWorkMode] = useState("All Internships");
  const [visibleCount, setVisibleCount] = useState(8);

  // Dynamic SEO Integration
  useSEO({
    title: "Explore Premium Opportunities Opportunities | Hireshala",
    description: "Discover verified managed internship and job opportunities with end-to-end support managed directly by Hireshala.",
    canonical: `${window.location.origin}/premium-opportunities`,
    ogTitle: "Explore Premium Opportunities Opportunities - Hireshala",
    ogDescription: "Apply to premium managed software engineering, UI/UX, product, and business roles verified directly by Hireshala.",
    ogType: "website"
  });

  const activeManagedData = useMemo(() => {
    const jobsList = Array.isArray(allJobs) ? allJobs : [];
    const internshipsList = Array.isArray(allInternships) ? allInternships : [];

    const managedInt = internshipsList
      .map((item) => ({
        ...item,
        opportunityType: "INTERNSHIP",
      }))
      .filter(isManagedOpportunity)
      .filter((item) => !isDeadlineExpired(item));

    const managedJbs = jobsList
      .map((item) => ({
        ...item,
        opportunityType: "JOB",
      }))
      .filter(isManagedOpportunity)
      .filter((item) => !isDeadlineExpired(item));

    return [...managedInt, ...managedJbs];
  }, [allJobs, allInternships]);

  const filteredOpportunities = useMemo(() => {
    return activeManagedData.filter((item) => {
      // 1. Tab filter
      const tabLower = workMode.toLowerCase();
      if (tabLower === "all internships") {
        if (item.opportunityType !== "INTERNSHIP") return false;
      } else if (tabLower === "all jobs") {
        if (item.opportunityType !== "JOB") return false;
      } else if (tabLower === "remote") {
        if ((item.workMode || "").toLowerCase() !== "remote") return false;
      } else if (tabLower === "hybrid") {
        if ((item.workMode || "").toLowerCase() !== "hybrid") return false;
      } else if (tabLower === "onsite") {
        const mode = (item.workMode || "").toLowerCase();
        if (mode !== "onsite" && mode !== "on-site" && mode !== "work from office") return false;
      }

      // 2. Search query filter
      if (searchVal.trim()) {
        const q = searchVal.toLowerCase().trim();
        const title = (item.title || "").toLowerCase();
        const company = (item.company || "").toLowerCase();
        const location = (item.location || "").toLowerCase();
        if (!title.includes(q) && !company.includes(q) && !location.includes(q)) {
          return false;
        }
      }

      return true;
    });
  }, [searchVal, workMode, activeManagedData]);

  const visibleOpportunities = useMemo(() => {
    return filteredOpportunities.slice(0, visibleCount);
  }, [filteredOpportunities, visibleCount]);

  const hasMore = visibleCount < filteredOpportunities.length;
  const isLoadingMore = jobsLoading || intLoading;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + 8);
  }, []);

  const handleSearchChange = useCallback((e) => {
    setSearchVal(e.target.value);
    setVisibleCount(8);
  }, []);

  const handleWorkModeChange = useCallback((tab) => {
    setWorkMode(tab);
    setVisibleCount(8);
  }, []);

  const sentryRef = useIntersectionObserver({ hasMore, loadMore });

  return (
    <div className="min-h-screen bg-[#F5F9FD] pb-4 sm:pb-24">
      {/* 1. Hero Section Banner */}
      <ManagedHiringBanner />

      {/* 2. Search & Filter Bar Section */}
      <OpportunitySearch
        searchVal={searchVal}
        onSearchChange={handleSearchChange}
        workMode={workMode}
        onWorkModeChange={handleWorkModeChange}
        type="internship"
        tabs={MANAGED_TABS}
      />

      {/* 3. Premium Opportunities Grid */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-0">
        {filteredOpportunities.length === 0 ? (
          /* Empty Search Results Layout */
          <div className="flex flex-col items-center justify-center py-20 px-6 bg-white border border-[#E9F2FF] rounded-2xl shadow-sm text-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="1.5" className="w-16 h-16 mb-4 opacity-50">
              <circle cx="12" cy="12" r="10" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            <h3 className="text-xl font-bold text-slate-800 mb-1">No managed opportunities found</h3>
            <p className="text-slate-500 text-sm max-w-sm">
              {searchVal && searchVal.trim()
                ? `We couldn't find any opportunities matching "${searchVal.trim()}". Try modifying your keywords or clearing the filters.`
                : "No managed opportunities available matching your selected filters. Try clearing the filters or check back later."}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile View: Dynamic independent horizontal scrolling rows */}
            <div className="flex flex-col gap-4 sm:hidden w-full pt-1">
              {Array.from({ length: Math.ceil(visibleOpportunities.length / 6) }, (_, i) => (
                <div key={i} className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-3.5 pt-2 pb-2">
                  {visibleOpportunities.slice(i * 6, (i + 1) * 6).map((item) => (
                    <div key={item.id || item._id} className="snap-start shrink-0 w-[270px]">
                      <OpportunityCard opportunity={item} type={item.opportunityType === "JOB" ? "job" : "internship"} />
                    </div>
                  ))}
                </div>
              ))}
              {isLoadingMore && (
                <div className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-3.5 pt-2 pb-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={`skeleton-${i}`} className="snap-start shrink-0 w-[270px]">
                      <SkeletonCard />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Desktop View */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6 lg:gap-8 w-full">
              {visibleOpportunities.map((item) => (
                <OpportunityCard
                  key={item.id || item._id}
                  opportunity={item}
                  type={item.opportunityType === "JOB" ? "job" : "internship"}
                />
              ))}

              {/* Skeleton Loaders */}
              {isLoadingMore && (
                <>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <SkeletonCard key={`skeleton-${i}`} />
                  ))}
                </>
              )}
            </div>
          </>
        )}

        {/* Scroll Sentry Element */}
        {hasMore && <div ref={sentryRef} className="h-10 w-full mt-2 sm:mt-8 pointer-events-none"></div>}
      </main>
    </div>
  );
}
