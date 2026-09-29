import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { mockInternships } from "../../../features/internships/mock/internships";
import { mockJobs } from "../../../features/jobs/mock/jobs";
import { useJobs } from "../../../features/jobs/hooks/useJobs";
import { useInternships } from "../../../features/internships/hooks/useInternships";
import StudentOpportunityListPage from "../Internships/StudentOpportunityListPage";
import { isDeadlineExpired } from "../../../utils/helper/opportunityFormatter";

const MANAGED_HIRING_SEO = {
  title: "Managed Hiring | HireShala Student Portal",
  description: "Discover internship and job opportunities managed by HireShala tailored to your career goals.",
  keywords: "managed hiring, student portal, internships, jobs, opportunities, hireshala",
};

const MANAGED_TABS = ["All Internships", "All Jobs", "Remote", "Hybrid", "Onsite"];

// Combine mock internships and jobs, filtering ONLY for Managed by HireShala opportunities
const managedMockData = [
  ...mockInternships.map((item) => ({
    ...item,
    opportunityType: "INTERNSHIP",
    isManaged: true,
    badge: "Managed by HireShala",
  })),
  ...mockJobs.map((item) => ({
    ...item,
    opportunityType: "JOB",
    isManaged: true,
    badge: "Managed by HireShala",
  })),
].filter((item) => {
  const badgeLower = (item.badge || "").toLowerCase();
  const postedByLower = (item.postedBy || "").toLowerCase();
  const postedByTypeLower = (item.postedByType || "").toLowerCase();

  return (
    item.isManaged ||
    badgeLower.includes("managed") ||
    postedByTypeLower === "managed_by_hireshala" ||
    postedByLower === "hireshala"
  );
});

function isManagedOpportunity(item) {
  if (!item) return false;
  const comp = typeof item.company === "string" ? item.company.toLowerCase() : "";
  const badgeLower = typeof item.badge === "string" ? item.badge.toLowerCase() : "";
  return (
    item.isManaged === true ||
    item.badge === "Managed by HireShala" ||
    item.badge === "MANAGED" ||
    badgeLower.includes("managed") ||
    item.postedBy === "HireShala" ||
    item.postedByType === "MANAGED_BY_HIRESHALA" ||
    item.rawJob?.postedByType === "MANAGED_BY_HIRESHALA" ||
    comp.includes("hireshala")
  );
}

export default function ManagedHiring() {
  const navigate = useNavigate();
  const { allJobs } = useJobs();
  const { allInternships } = useInternships();
  const [searchVal, setSearchVal] = useState("");
  const [activeTab, setActiveTab] = useState("All Internships");
  const [visibleCount, setVisibleCount] = useState(8);

  const activeManagedData = useMemo(() => {
    const jobsList = Array.isArray(allJobs) && allJobs.length > 0 ? allJobs : mockJobs;
    const internshipsList = Array.isArray(allInternships) && allInternships.length > 0 ? allInternships : mockInternships;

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
      heroTitle="Explore Opportunities Tailored to you"
      heroSubtitle="Discover internship and job  opportunities that help you apply your knowledge in real-world environments."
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
      onCardClick={(opportunity) => {
        const isJob =
          opportunity?.opportunityType === "JOB" ||
          Boolean(opportunity?.package || opportunity?.experience);

        navigate(
          isJob
            ? "/student/opportunities/explore-job"
            : "/student/opportunities/explore-opprtunity",
          {
            state: { selectedSlug: opportunity?.slug },
          }
        );
      }}
    />
  );
}
