import { useJobs } from "../../../features/jobs/hooks/useJobs";
import { useSEO } from "../../../hooks/useSEO";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import OpportunityHero from "../../../components/cards/OpportunityCard/OpportunityHero";
import OpportunitySearch from "../../../components/cards/OpportunityCard/OpportunitySearch";
import OpportunityListingGrid from "../../../components/cards/OpportunityCard/OpportunityListingGrid";
import { PUBLIC_WORK_MODE_TABS } from "../../../constants/constants";

export default function JobsList() {
  const {
    searchVal,
    workMode,
    visibleJobs,
    filteredCount,
    isLoading,
    error,
    hasMore,
    isLoadingMore,
    loadMore,
    handleSearchChange,
    handleWorkModeChange,
  } = useJobs();

  // Dynamic SEO Integration
  useSEO({
    title: "Explore Job Opportunities | Hireshala",
    description: "Discover verified hybrid, remote, and onsite job opportunities at leading companies including Microsoft, Google, Swiggy, Adobe, and Paytm, managed directly by Hireshala.",
    canonical: `${window.location.origin}/jobs`,
    ogTitle: "Explore High-Quality Jobs - Hireshala",
    ogDescription: "Apply to premium software engineering, UI/UX, product, and business jobs. Verified directly by Hireshala.",
    ogType: "website",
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
        <OpportunityListingGrid
          items={filteredCount === 0 && !isLoading ? [] : visibleJobs}
          type="job"
          isLoading={isLoading}
          error={error}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          sentryRef={sentryRef}
          loadingText="Loading jobs..."
          emptyTitle="No jobs found"
          emptyMessage={emptyStateMessage}
        />
      </main>
    </div>
  );
}
