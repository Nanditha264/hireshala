import { useState, useEffect, useMemo, useCallback, useRef } from "react";

export function useOpportunities({ mockData }) {
  const [searchVal, setSearchVal] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [workMode, setWorkMode] = useState("All"); // "All" | "Remote" | "Hybrid" | "Onsite"
  const [visibleCount, setVisibleCount] = useState(8);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const timeoutRef = useRef(null);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Debounce search input (300ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchVal);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchVal]);

  // Filter opportunities using memoization to avoid redundant computations
  const filteredOpportunities = useMemo(() => {
    return mockData.filter((item) => {
      // 1. Filter by work mode (supports "All", "Remote", "Hybrid", "Onsite" case insensitively)
      if (workMode !== "All") {
        if (workMode === "Managed Hiring" || workMode === "MANAGED") {
          const comp = typeof item.company === "string" ? item.company.toLowerCase() : "";
          const isManaged =
            item.isManaged === true ||
            item.badge === "Managed by HireShala" ||
            item.badge === "MANAGED" ||
            item.postedBy === "HireShala" ||
            comp.includes("hireshala");
          if (!isManaged) return false;
        } else {
          const itemMode = (item.workMode || "").toLowerCase();
          const filterMode = workMode.toLowerCase();
          // Support 'work from office' as 'onsite' mapping
          if (filterMode === "onsite") {
            if (itemMode !== "onsite" && itemMode !== "work from office") {
              return false;
            }
          } else if (itemMode !== filterMode) {
            return false;
          }
        }
      }

      // 2. Filter by search term (title, company, location)
      if (debouncedSearch.trim() !== "") {
        const query = debouncedSearch.toLowerCase().trim();
        const titleMatch = item.title.toLowerCase().includes(query);
        const companyMatch = item.company.toLowerCase().includes(query);
        const locationMatch = item.location.toLowerCase().includes(query);

        return titleMatch || companyMatch || locationMatch;
      }

      return true;
    });
  }, [debouncedSearch, workMode, mockData]);

  // Paginated/visible slice of filtered opportunities
  const visibleOpportunities = useMemo(() => {
    return filteredOpportunities.slice(0, visibleCount);
  }, [filteredOpportunities, visibleCount]);

  const hasMore = visibleCount < filteredOpportunities.length;

  // Function to load the next batch of 8 opportunities (with simulated delay for UX skeleton loader)
  const loadMore = useCallback(() => {
    if (!hasMore || isLoadingMore) return;

    setIsLoadingMore(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setVisibleCount((prev) => prev + 8);
      setIsLoadingMore(false);
    }, 600); // 600ms delay to showcase the premium skeleton loaders
  }, [hasMore, isLoadingMore]);

  // Direct handlers batch pagination resets to prevent race conditions & flickering
  const handleSearchChange = useCallback((e) => {
    const val = e.target.value;
    setSearchVal(val);
    setVisibleCount(8);
    setIsLoadingMore(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  const handleWorkModeChange = useCallback((mode) => {
    setWorkMode(mode);
    setVisibleCount(8);
    setIsLoadingMore(false);
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }, []);

  return {
    searchVal,
    debouncedSearch,
    workMode,
    visibleOpportunities,
    filteredCount: filteredOpportunities.length,
    hasMore,
    isLoadingMore,
    loadMore,
    handleSearchChange,
    handleWorkModeChange,
  };
}
