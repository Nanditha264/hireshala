import { useState, useMemo, useCallback } from "react";
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import { useInternships } from "../../../features/internships/hooks/useInternships";
import { useSEO } from "../../../hooks/useSEO";
import { useIntersectionObserver } from "../../../hooks/useIntersectionObserver";
import ManagedHiringBanner from "../../Candidate/managedhiring/ManagedHiringBanner";
import OpportunitySearch from "../../../components/cards/OpportunityCard/OpportunitySearch";
import OpportunityListingGrid from "../../../components/cards/OpportunityCard/OpportunityListingGrid";
import { isDeadlineExpired, isManagedOpportunity } from "../../../utils/helper/opportunityFormatter";

const MANAGED_TABS = ["All", "All Internships", "All Jobs", "Remote", "Hybrid", "Onsite"];

export default function ManagedHiringList() {
  const { allJobs, isLoading: jobsLoading } = useJobs({ excludeManaged: false });
  const { allInternships, isLoading: intLoading } = useInternships({ excludeManaged: false });

  const [searchVal, setSearchVal] = useState("");
  const [workMode, setWorkMode] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);

  // Dynamic SEO Integration
  useSEO({
    title: "Explore Premium Opportunities | Hireshala",
    description: "Discover verified managed internship and job opportunities with end-to-end support managed directly by Hireshala.",
    canonical: `${window.location.origin}/premium-opportunities`,
    ogTitle: "Explore Premium Opportunities - Hireshala",
    ogDescription: "Apply to premium managed software engineering, UI/UX, product, and business roles verified directly by Hireshala.",
    ogType: "website",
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
          isLoading={false}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          sentryRef={sentryRef}
          emptyTitle="No managed opportunities found"
          emptyMessage={emptyMessage}
        />
      </main>
    </div>
  );
}
