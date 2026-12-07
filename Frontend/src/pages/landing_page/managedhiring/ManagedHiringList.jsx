import { useSEO } from "../../../hooks/useSEO";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import { useManagedHiringData } from "../../../hooks/useManagedHiringData";
import ManagedHiringBanner from "../../Candidate/managedhiring/ManagedHiringBanner";
import OpportunitySearch from "../../../components/cards/OpportunityCard/OpportunitySearch";
import OpportunityListingGrid from "../../../components/cards/OpportunityCard/OpportunityListingGrid";

export default function ManagedHiringList() {
  const {
    searchVal,
    workMode,
    handleSearchChange,
    handleWorkModeChange,
    visibleOpportunities,
    hasMore,
    loadMore,
    isLoading,
    error,
    isLoadingMore,
    MANAGED_TABS,
  } = useManagedHiringData();

  // Dynamic SEO Integration
  useSEO({
    title: "Explore Premium Opportunities | Hireshala",
    description: "Discover verified managed internship and job opportunities with end-to-end support managed directly by Hireshala.",
    canonical: `${window.location.origin}/premium-opportunities`,
    ogTitle: "Explore Premium Opportunities - Hireshala",
    ogDescription: "Apply to premium managed software engineering, UI/UX, product, and business roles verified directly by Hireshala.",
    ogType: "website",
  });

  const sentryRef = useIntersectionObserver({ hasMore, loadMore });

  const trimmedSearch = searchVal?.trim();
  const emptyMessage = trimmedSearch
    ? `We couldn't find any opportunities matching "${trimmedSearch}". Try modifying your keywords or clearing the filters.`
    : "No managed opportunities available matching your selected filters. Try clearing the filters or check back later.";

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
        <OpportunityListingGrid
          items={visibleOpportunities}
          type={(item) => (item.opportunityType === "JOB" ? "job" : "internship")}
          isLoading={isLoading}
          error={error}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          sentryRef={sentryRef}
          loadingText="Loading premium opportunities..."
          emptyTitle="No managed opportunities found"
          emptyMessage={emptyMessage}
        />
      </main>
    </div>
  );
}
