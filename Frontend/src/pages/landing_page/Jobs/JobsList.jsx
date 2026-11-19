
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import { useSEO } from "../../../hooks/useSEO";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import OpportunityCard from "../../../components/cards/OpportunityCard/OpportunityCard";
import SkeletonCard from "../../../components/cards/InternshipCard/SkeletonCard";
import OpportunityHero from "../../../components/cards/OpportunityCard/OpportunityHero";
import OpportunitySearch from "../../../components/cards/OpportunityCard/OpportunitySearch";
import { PUBLIC_WORK_MODE_TABS } from "../../../constants/constants";
import {useState } from "react";
import OpportunityDetailsLayout from "../Home/components/OpportunityDetailModal";

export default function JobsList() {
  const {
    searchVal,
    workMode,
    visibleJobs,
    filteredCount,
    isLoading,
    hasMore,
    isLoadingMore,
    loadMore,
    handleSearchChange,
    handleWorkModeChange
  } = useJobs();

  const [selected, setSelected]= useState(null);

  // Dynamic SEO Integration
  useSEO({
    title: "Explore Job Opportunities | Hireshala",
    description: "Discover verified hybrid, remote, and onsite job opportunities at leading companies including Microsoft, Google, Swiggy, Adobe, and Paytm, managed directly by Hireshala.",
    canonical: `${window.location.origin}/jobs`,
    ogTitle: "Explore High-Quality Jobs - Hireshala",
    ogDescription: "Apply to premium software engineering, UI/UX, product, and business jobs. Verified directly by Hireshala.",
    ogType: "website"
  });

  // Reusable Intersection Observer hook for infinite scroll pagination
  const sentryRef = useIntersectionObserver({ hasMore, loadMore });
  const searchQuery = searchVal?.trim();
  const emptyStateMessage = searchQuery
    ? `We couldn't find any opportunities matching "${searchQuery}". Try modifying your keywords or clearing the filters.`
    : "No job opportunities available matching your selected filters. Try clearing the filters or check back later.";

  return (
    <div className="min-h-screen bg-[#F5F9FD] pb-4 sm:pb-24">
      {/* 1. Hero Section */}
      <OpportunityHero type="job" />

      {/* 2. Search & Filter Bar Section */}
      <OpportunitySearch
        searchVal={searchVal}
        onSearchChange={handleSearchChange}
        workMode={workMode}
        onWorkModeChange={handleWorkModeChange}
        type="job"
        tabs={PUBLIC_WORK_MODE_TABS}
      />

      {/* 3. Job Grid */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-0">
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 px-6">
            <p className="text-slate-500 text-sm">Loading jobs...</p>
          </div>
        )}
        {!isLoading && filteredCount === 0 && (
          /* Empty Search Results Layout */
          <div className="flex flex-col items-center justify-center py-20 px-6 bg-white border border-[#E9F2FF] rounded-2xl shadow-sm text-center">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="1.5" className="w-16 h-16 mb-4 opacity-50">
              <circle cx="12" cy="12" r="10" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            <h3 className="text-xl font-bold text-slate-800 mb-1">No jobs found</h3>
            <p className="text-slate-500 text-sm max-w-sm">
              {emptyStateMessage}
            </p>
          </div>
        )}
        {!isLoading && filteredCount !== 0 && (
          <>
            {/* Mobile View: Dynamic independent horizontal scrolling rows with reduced spacing */}
            <div className="flex flex-col gap-4 sm:hidden w-full pt-1">
              {Array.from({ length: Math.ceil(visibleJobs.length / 6) }, (_, i) => (
                <div key={i} className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-3.5 pt-2 pb-2">
                  {visibleJobs.slice(i * 6, (i + 1) * 6).map((job) => (
                    <div key={job.id} className="snap-start shrink-0 w-[270px]">
                      <OpportunityCard opportunity={job} type="job" />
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
              {visibleJobs.map((job) => (
                <OpportunityCard
                  key={job.id}
                  opportunity={job}
                  type="job"
                  onClick={(opp) => setSelected(job)}
                />
              ))}

              {/* Skeleton Loaders (Rendered during page loading delay) */}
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
      <OpportunityDetailsLayout
      isOpen={!!selected}
      opportunity={selected}
      onClose={() => setSelected(null)}
      />
    </div>
  );
}
