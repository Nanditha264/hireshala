import React, { useState, useMemo, useCallback } from "react";
import EnrollStatsCards from "./Components/EnrollStatsCards";
import EnrollFilterTabs from "./Components/EnrollFilterTabs";
import EnrollTableToolbar from "./Components/EnrollTableToolbar";
import EnrollInternshipTable from "./Components/EnrollInternshipTable";
import CandidateDetailModal from "./Components/CandidateDetailModal";
import {
  INITIAL_STATS,
  TAB_COUNTS,
  INITIAL_ENROLLMENTS,
} from "./data/mockEnrollInternship";

export default function EnrollInternshipProgram() {
  const [candidates, setCandidates] = useState(INITIAL_ENROLLMENTS);
  const [stats, setStats] = useState(INITIAL_STATS);

  // Filter states
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [timeCycle, setTimeCycle] = useState("Oldest");

  // Table state
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Modal state
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Helper date parser (normalizes both YYYY-MM-DD and DD Mon YYYY strings to local timestamps)
  const parseDateToTime = (dateStr, isEndOfDay = false) => {
    if (!dateStr) return null;
    if (typeof dateStr === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      const [y, m, d] = dateStr.split("-").map(Number);
      return isEndOfDay
        ? new Date(y, m - 1, d, 23, 59, 59, 999).getTime()
        : new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
    }
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return null;
    return isEndOfDay
      ? new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).getTime()
      : new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0).getTime();
  };

  // Filtered dataset
  const filteredCandidates = useMemo(() => {
    return candidates.filter((item) => {
      // 1. Tab filter (All, Selected, Pending, Refund)
      if (activeTab === "Selected" && item.status !== "Selected") return false;
      if (activeTab === "Pending" && item.status !== "Pending") return false;
      if (activeTab === "Refund" && item.status !== "Refund") return false;

      // 2. Search query filter
      if (search.trim()) {
        const query = search.toLowerCase().trim();
        const matchesName = item.name?.toLowerCase().includes(query);
        const matchesUniqueId = item.uniqueId?.toLowerCase().includes(query);
        const matchesEmail = item.email?.toLowerCase().includes(query);
        const matchesMobile = item.mobile?.toLowerCase().includes(query);
        const matchesProfile = item.internshipProfile?.toLowerCase().includes(query);

        if (!matchesName && !matchesUniqueId && !matchesEmail && !matchesMobile && !matchesProfile) {
          return false;
        }
      }

      // 3. Enrollment Date range
      if (startDate || endDate) {
        const itemTime = parseDateToTime(item.enrollmentDate, false);
        if (itemTime !== null) {
          if (startDate) {
            const start = parseDateToTime(startDate, false);
            if (start && itemTime < start) return false;
          }
          if (endDate) {
            const end = parseDateToTime(endDate, true);
            if (end && itemTime > end) return false;
          }
        }
      }

      return true;
    });
  }, [candidates, activeTab, search, startDate, endDate]);

  // Sorted dataset
  const sortedCandidates = useMemo(() => {
    let result = [...filteredCandidates];

    // 1. Column header sort (if user clicked any table column)
    if (sortConfig.key) {
      return result.sort((a, b) => {
        let aVal = a[sortConfig.key] ?? "";
        let bVal = b[sortConfig.key] ?? "";

        if (sortConfig.key === "enrollmentDate") {
          aVal = parseDateToTime(aVal) || 0;
          bVal = parseDateToTime(bVal) || 0;
        } else if (sortConfig.key === "timeCycle") {
          const isClosedA = a.status === "Selected" || a.status === "Refund";
          const isClosedB = b.status === "Selected" || b.status === "Refund";
          const numA = parseInt(a.timeCycle, 10);
          const numB = parseInt(b.timeCycle, 10);
          const valA = isClosedA ? 9999 : (Number.isNaN(numA) ? 999 : numA);
          const valB = isClosedB ? 9999 : (Number.isNaN(numB) ? 999 : numB);
          aVal = valA;
          bVal = valB;
        } else if (sortConfig.key === "sNo" || sortConfig.key === "id") {
          aVal = Number(aVal) || 0;
          bVal = Number(bVal) || 0;
        } else if (typeof aVal === "string") {
          aVal = aVal.toLowerCase();
          bVal = String(bVal).toLowerCase();
        }

        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    // 2. Default sorting controlled by Time Cycle dropdown
    // "Oldest": Overdue/negative days (-6, -4, -2) and smallest days remaining (4, 5, 7 days left) come first; Selected and Refund candidates are "Close"
    if (timeCycle === "Oldest") {
      return result.sort((a, b) => {
        const isClosedA = a.status === "Selected" || a.status === "Refund";
        const isClosedB = b.status === "Selected" || b.status === "Refund";

        if (isClosedA !== isClosedB) {
          return isClosedA ? 1 : -1; // Active candidates with remaining days first
        }

        if (!isClosedA && !isClosedB) {
          const numA = parseInt(a.timeCycle, 10);
          const numB = parseInt(b.timeCycle, 10);
          const daysA = Number.isNaN(numA) ? 999 : numA;
          const daysB = Number.isNaN(numB) ? 999 : numB;
          if (daysA !== daysB) {
            return daysA - daysB; // Smallest / most overdue first (-6, -4, -2, 4, 7...)
          }
        }

        // If both are Closed (e.g., in Selected tab or Refund tab) or equal days, sort by enrollment date oldest first
        const timeA = parseDateToTime(a.enrollmentDate) || 0;
        const timeB = parseDateToTime(b.enrollmentDate) || 0;
        return timeA - timeB;
      });
    }

    // "Newest": Most recently enrolled / newest candidate at the top
    return result.sort((a, b) => {
      const timeA = parseDateToTime(a.enrollmentDate) || 0;
      const timeB = parseDateToTime(b.enrollmentDate) || 0;
      return timeB - timeA;
    });
  }, [filteredCandidates, sortConfig, timeCycle]);

  // Paginated records
  const paginatedCandidates = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return sortedCandidates.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedCandidates, currentPage, rowsPerPage]);

  // Display Total Count (matching 1,248 or filtered count)
  const displayTotalCount = useMemo(() => {
    if (activeTab === "All" && !search.trim() && !startDate && !endDate) {
      return 1248;
    }
    if (activeTab === "Selected" && !search.trim()) return 642;
    if (activeTab === "Pending" && !search.trim()) return 428;
    if (activeTab === "Refund" && !search.trim()) return 178;
    return filteredCandidates.length;
  }, [activeTab, search, startDate, endDate, filteredCandidates.length]);

  // Handlers
  const handleSort = useCallback((key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  }, []);

  const handleTabChange = useCallback((tabId) => {
    setActiveTab(tabId);
    setCurrentPage(1);
  }, []);

  const handleView = useCallback((candidate) => {
    setSelectedCandidate(candidate);
    setIsModalOpen(true);
  }, []);

  const handleUpdateStatus = useCallback((id, nextStatus) => {
    setCandidates((prev) =>
      prev.map((c) =>
        c.uniqueId === id || c.id === id ? { ...c, status: nextStatus } : c
      )
    );
    setSelectedCandidate((prev) =>
      prev ? { ...prev, status: nextStatus } : null
    );
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveTab("All");
    setSearch("");
    setStartDate("");
    setEndDate("");
    setTimeCycle("Oldest");
    setCurrentPage(1);
    setSortConfig({ key: null, direction: "asc" });
  }, []);

  const handleExport = useCallback(() => {
    if (!sortedCandidates.length) return;

    const headers = [
      "S.No.",
      "Name",
      "Unique ID",
      "Email ID",
      "Mobile No.",
      "Enrollment Date",
      "Time Cycle",
      "Internship Profile",
      "Status",
    ];

    const rows = sortedCandidates.map((c, idx) => [
      idx + 1,
      `"${c.name}"`,
      `"${c.uniqueId}"`,
      `"${c.email}"`,
      `"${c.mobile}"`,
      `"${c.enrollmentDate}"`,
      `"${
        c.status === "Selected" || c.status === "Refund"
          ? "Close"
          : c.timeCycle
      }"`,
      `"${c.internshipProfile}"`,
      `"${c.status}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `enroll-internship-program-${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [sortedCandidates]);

  return (
    <div className="w-full min-h-screen bg-[#F3F6FA] p-4 sm:p-6 lg:p-8">
      {/* ================= 4 STAT CARDS ================= */}
      <EnrollStatsCards stats={stats} />

      {/* ================= FILTER TABS BAR ================= */}
      <EnrollFilterTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        counts={TAB_COUNTS}
      />

      {/* ================= MAIN TABLE CARD ================= */}
      <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-2xs">
        {/* TOOLBAR */}
        <EnrollTableToolbar
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          startDate={startDate}
          endDate={endDate}
          onDateChange={(s, e) => {
            setStartDate(s);
            setEndDate(e);
            setCurrentPage(1);
          }}
          timeCycle={timeCycle}
          onTimeCycleChange={(val) => {
            setTimeCycle(val);
            setSortConfig({ key: null, direction: "asc" }); // Clear column sort so dropdown takes effect
            setCurrentPage(1);
          }}
          onReset={handleResetFilters}
          onExport={handleExport}
        />

        {/* CANDIDATES DATA TABLE */}
        <EnrollInternshipTable
          candidates={paginatedCandidates}
          onView={handleView}
          sortConfig={sortConfig}
          onSort={handleSort}
          currentPage={currentPage}
          totalItems={displayTotalCount}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* ================= CANDIDATE DETAIL MODAL ================= */}
      <CandidateDetailModal
        candidate={selectedCandidate}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}