import { useInternships } from "../../../features/internships/hooks/useInternships";
import { useSEO } from "../../../hooks/useSEO";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import OpportunityHero from "../../../components/cards/OpportunityCard/OpportunityHero";
import OpportunitySearch from "../../../components/cards/OpportunityCard/OpportunitySearch";
import OpportunityListingGrid from "../../../components/cards/OpportunityCard/OpportunityListingGrid";
import { PUBLIC_WORK_MODE_TABS } from "../../../constants/constants";

export default function InternshipList() {
  const {
    searchVal,
    workMode,
    visibleInternships,
    filteredCount,
    isLoading,
    error,
    hasMore,
    isLoadingMore,
    loadMore,
    handleSearchChange,
    handleWorkModeChange,
  } = useInternships();

  // Dynamic SEO Integration
  useSEO({
    title: "Explore Internship Opportunities | Hireshala",
    description: "Discover verified hybrid, remote, and onsite internship opportunities at leading companies including Microsoft, Google, Swiggy, Adobe, and Swiggy, managed directly by Hireshala.",
    canonical: `${window.location.origin}/internships`,
    ogTitle: "Explore High-Quality Internships - Hireshala",
    ogDescription: "Apply to premium software engineering, UI/UX, product, and business internships. Verified directly by Hireshala.",
    ogType: "website",
  });

  // Reusable Intersection Observer hook for infinite scroll pagination
  const sentryRef = useIntersectionObserver({ hasMore, loadMore });

  const trimmedSearch = searchVal?.trim();
  const emptySearchMessage = trimmedSearch
    ? `We couldn't find any opportunities matching "${trimmedSearch}". Try modifying your keywords or clearing the filters.`
    : "No internship opportunities available matching your selected filters. Try clearing the filters or check back later.";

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
        <OpportunityListingGrid
          items={filteredCount === 0 && !isLoading ? [] : visibleInternships}
          type="internship"
          isLoading={isLoading}
          error={error}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          sentryRef={sentryRef}
          loadingText="Loading internships..."
          emptyTitle="No internships found"
          emptyMessage={emptySearchMessage}
        />
      </main>
    </div>
  );
}
