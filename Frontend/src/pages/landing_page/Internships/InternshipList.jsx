import { useInternships } from "../../../features/internships/hooks/useInternships";
import { useSEO } from "../../../hooks/useSEO";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import OpportunityCard from "../../../components/cards/OpportunityCard/OpportunityCard";
import SkeletonCard from "../../../components/cards/InternshipCard/SkeletonCard";
import OpportunityHero from "../../../components/cards/OpportunityCard/OpportunityHero";
import OpportunitySearch from "../../../components/cards/OpportunityCard/OpportunitySearch";
import { PUBLIC_WORK_MODE_TABS } from "../../../constants/constants";
import { useState } from "react";
import OpportunityDetailModal from "../Home/components/OpportunityDetailModal";
import OpportunityDetailsLayout from "../Home/components/OpportunityDetailModal";


export default function InternshipList() {
  const {
    searchVal,
    workMode,
    visibleInternships,
    filteredCount,
    isLoading,
    hasMore,
    isLoadingMore,
    loadMore,
    handleSearchChange,
    handleWorkModeChange
  } = useInternships();

  const [selected, setselected] = useState(null);

  // Dynamic SEO Integration
  useSEO({
    title: "Explore Internship Opportunities | Hireshala",
    description: "Discover verified hybrid, remote, and onsite internship opportunities at leading companies including Microsoft, Google, Swiggy, Adobe, and Swiggy, managed directly by Hireshala.",
    canonical: `${window.location.origin}/internships`,
    ogTitle: "Explore High-Quality Internships - Hireshala",
    ogDescription: "Apply to premium software engineering, UI/UX, product, and business internships. Verified directly by Hireshala.",
    ogType: "website"
  });

  // Reusable Intersection Observer hook for infinite scroll pagination
  const sentryRef = useIntersectionObserver({ hasMore, loadMore });

  const trimmedSearch = searchVal?.trim();
  const emptySearchMessage = trimmedSearch
    ? `We couldn't find any opportunities matching "${trimmedSearch}". Try modifying your keywords or clearing the filters.`
    : "No internship opportunities available matching your selected filters. Try clearing the filters or check back later.";

  let internshipContent;
  if (isLoading) {
    internshipContent = (
      <div className="flex flex-col items-center justify-center py-20 px-6">
        <p className="text-slate-500 text-sm">Loading internships...</p>
      </div>
    );
  } else if (filteredCount === 0) {
    internshipContent = (
      <div className="flex flex-col items-center justify-center py-20 px-6 bg-white border border-[#E9F2FF] rounded-2xl shadow-sm text-center">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="1.5" className="w-16 h-16 mb-4 opacity-50">
          <circle cx="12" cy="12" r="10" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
        <h3 className="text-xl font-bold text-slate-800 mb-1">No internships found</h3>
        <p className="text-slate-500 text-sm max-w-sm">{emptySearchMessage}</p>
      </div>
    );
  } else {
    internshipContent = (
      <>
        {/* Mobile View: Dynamic independent horizontal scrolling rows with reduced spacing */}
        <div className="flex flex-col gap-4 sm:hidden w-full pt-1">
          {Array.from({ length: Math.ceil(visibleInternships.length / 6) }, (_, i) => (
            <div key={i} className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar gap-3.5 pt-2 pb-2">
              {visibleInternships.slice(i * 6, (i + 1) * 6).map((internship) => (
                <div key={internship.id} className="snap-start shrink-0 w-[270px]">
                  <OpportunityCard 
                    opportunity={internship}
                    type="internship"
                    onClick={(opp) => setselected(internship)}
                  />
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
          {visibleInternships.map((internship) => (
            <OpportunityCard
              key={internship.id}
              opportunity={internship}
              type="internship"
              onClick={(opp) => setselected(internship)}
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
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F9FD] pb-4 sm:pb-24">
      {/* 1. Hero Section */}
      <OpportunityHero type="internship" />

      {/* 2. Search & Filter Bar Section */}
      <OpportunitySearch
        searchVal={searchVal}
        onSearchChange={handleSearchChange}
        workMode={workMode}
        onWorkModeChange={handleWorkModeChange}
        type="internship"
        tabs={PUBLIC_WORK_MODE_TABS}
      />

      {/* 3. Internship Grid */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:mt-0">
        {internshipContent}

        {/* Scroll Sentry Element */}
        {hasMore && <div ref={sentryRef} className="h-10 w-full mt-2 sm:mt-8 pointer-events-none"></div>}
      </main>
      <OpportunityDetailsLayout
      isOpen={!!selected}
      opportunity={selected}
      onClose={() => setselected(null)}
      type="internship"
     />
     </div>
  );
}
