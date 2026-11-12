import { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import { useInternships } from "../../../features/internships/hooks/useInternships";
import StudentOpportunityListPage from "../Internships/StudentOpportunityListPage";
import { isDeadlineExpired, isManagedOpportunity } from "../../../utils/helper/opportunityFormatter";
import ManagedHiringBanner from "./ManagedHiringBanner";

const MANAGED_HIRING_SEO = {
  title: "Premium Opportunities | Hireshala Student Portal",
  description: "Discover internship and job opportunities managed by Hireshala tailored to your career goals.",
  keywords: "Premium Opportunities, student portal, internships, jobs, opportunities, Hireshala",
};

const MANAGED_TABS = ["All", "All Internships", "All Jobs", "Remote", "Hybrid", "Onsite"];

export default function ManagedHiring() {
  const navigate = useNavigate();
  const { allJobs } = useJobs({ excludeManaged: false });
  const { allInternships } = useInternships({ excludeManaged: false });
  const [searchVal, setSearchVal] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);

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
      const tabLower = activeTab.toLowerCase();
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
  }, [searchVal, activeTab, activeManagedData]);

  const visibleOpportunities = useMemo(() => {
    return filteredOpportunities.slice(0, visibleCount);
  }, [filteredOpportunities, visibleCount]);

  const handleSearchChange = useCallback((e) => {
    setSearchVal(e.target.value);
    setVisibleCount(8);
  }, []);

  const handleWorkModeChange = useCallback((tab) => {
    setActiveTab(tab);
    setVisibleCount(8);
  }, []);

  const hasMore = visibleCount < filteredOpportunities.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => prev + 8);
  }, []);

  return (
    <StudentOpportunityListPage
      seo={MANAGED_HIRING_SEO}
      heroComponent={
        <div className="">
          <ManagedHiringBanner />
        </div>
      }
      type="internship"
      items={visibleOpportunities}
      searchVal={searchVal}
      workMode={activeTab}
      handleSearchChange={handleSearchChange}
      handleWorkModeChange={handleWorkModeChange}
      hasMore={hasMore}
      loadMore={loadMore}
      tabs={MANAGED_TABS}
      emptyTitle="No managed opportunities found"
      showBanner={false}
      onCardClick={(opportunity) => {
        const oppId = opportunity?._id || opportunity?.id || opportunity?.slug;
        const isJob =
          opportunity?.opportunityType === "JOB" ||
          Boolean(opportunity?.package || opportunity?.experience);
        const oppType = isJob ? "job" : "internship";

        navigate(
          oppId
            ? `/student/premium-opportunities/${oppType}/${oppId}`
            : `/student/premium-opportunities`,
          {
            state: { selectedSlug: oppId, opportunity },
          }
        );
      }}
    />
  );
}
