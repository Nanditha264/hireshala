import React, { useState, useMemo, useCallback } from "react";
import { HeadphonesIcon } from "lucide-react";
import { AdminPageHeader } from "../../../components/admin/common";
import StatsCards from "./components/StatsCards";
import FilterTabs from "./components/FilterTabs";
import FiltersBar from "./components/FiltersBar";
import EnrollmentsTable from "./components/EnrollmentsTable";
import ViewEnrollmentModal from "./components/ViewEnrollmentModal";
import {
  INITIAL_STATS,
  TAB_COUNTS,
  INITIAL_ENROLLMENTS,
} from "./data/mockCareerSupport";

export default function CareerSupport() {
  const [enrollments, setEnrollments] = useState(INITIAL_ENROLLMENTS);
  const [stats, setStats] = useState(INITIAL_STATS);

  // Filter states
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [enrollmentStartDate, setEnrollmentStartDate] = useState("");
  const [enrollmentEndDate, setEnrollmentEndDate] = useState("");
  const [expiryStartDate, setExpiryStartDate] = useState("");
  const [expiryEndDate, setExpiryEndDate] = useState("");

  // Table state: Sorting & Pagination
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Modal state
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dynamic counts for tabs
  const tabCounts = useMemo(() => {
    return {
      All: TAB_COUNTS.All,
      "1 Month": TAB_COUNTS["1 Month"],
      "3 Months": TAB_COUNTS["3 Months"],
      "6 Months": TAB_COUNTS["6 Months"],
      "1 Year": TAB_COUNTS["1 Year"],
      Active: TAB_COUNTS.Active,
      Expired: TAB_COUNTS.Expired,
    };
  }, []);

  // Helper date parser for filtering (e.g. "01 Jan 2025" or "2025-01-01")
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
  const filteredEnrollments = useMemo(() => {
    return enrollments.filter((item) => {
      // 1. Tab filter
      if (activeTab === "1 Month" && item.subscriptionPlan !== "1 Month") return false;
      if (activeTab === "3 Months" && item.subscriptionPlan !== "3 Months") return false;
      if (activeTab === "6 Months" && item.subscriptionPlan !== "6 Months") return false;
      if (activeTab === "1 Year" && item.subscriptionPlan !== "1 Year") return false;
      if (activeTab === "Active" && item.status !== "Active") return false;
      if (activeTab === "Expired" && item.status !== "Expired") return false;

      // 2. Status dropdown filter
      if (statusFilter !== "All Status" && item.status !== statusFilter) {
        return false;
      }

      // 3. Search query filter
      if (search.trim()) {
        const query = search.toLowerCase().trim();
        const matchesName = item.name?.toLowerCase().includes(query);
        const matchesUniqueId = item.uniqueId?.toLowerCase().includes(query);
        const matchesEmail = item.email?.toLowerCase().includes(query);
        const matchesMobile = item.mobile?.toLowerCase().includes(query);

        if (!matchesName && !matchesUniqueId && !matchesEmail && !matchesMobile) {
          return false;
        }
      }

      // 4. Enrollment Date Range
      if (enrollmentStartDate || enrollmentEndDate) {
        const itemTime = parseDateToTime(item.enrollmentDate, false);
        if (itemTime !== null) {
          if (enrollmentStartDate) {
            const start = parseDateToTime(enrollmentStartDate, false);
            if (start && itemTime < start) return false;
          }
          if (enrollmentEndDate) {
            const end = parseDateToTime(enrollmentEndDate, true);
            if (end && itemTime > end) return false;
          }
        }
      }

      // 5. Expiry Date Range
      if (expiryStartDate || expiryEndDate) {
        const itemTime = parseDateToTime(item.expiryDate, false);
        if (itemTime !== null) {
          if (expiryStartDate) {
            const start = parseDateToTime(expiryStartDate, false);
            if (start && itemTime < start) return false;
          }
          if (expiryEndDate) {
            const end = parseDateToTime(expiryEndDate, true);
            if (end && itemTime > end) return false;
          }
        }
      }

      return true;
    });
  }, [
    enrollments,
    activeTab,
    statusFilter,
    search,
    enrollmentStartDate,
    enrollmentEndDate,
    expiryStartDate,
    expiryEndDate,
  ]);

  // Sorted dataset
  const sortedEnrollments = useMemo(() => {
    if (!sortConfig.key) return filteredEnrollments;

    return [...filteredEnrollments].sort((a, b) => {
      let aVal = a[sortConfig.key] ?? "";
      let bVal = b[sortConfig.key] ?? "";

      if (sortConfig.key === "enrollmentDate" || sortConfig.key === "expiryDate") {
        aVal = parseDateToTime(aVal) || 0;
        bVal = parseDateToTime(bVal) || 0;
      } else if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = String(bVal).toLowerCase();
      }

      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredEnrollments, sortConfig]);

  // Paginated records
  const paginatedEnrollments = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return sortedEnrollments.slice(startIndex, startIndex + rowsPerPage);
  }, [sortedEnrollments, currentPage, rowsPerPage]);

  // Display count (matching 900 base count from Image 2 when no filter, or current filtered count)
  const displayTotalCount = useMemo(() => {
    if (activeTab === "All" && !search.trim() && statusFilter === "All Status" && !enrollmentStartDate && !expiryStartDate) {
      return TAB_COUNTS.All;
    }
    if (activeTab in TAB_COUNTS && !search.trim() && statusFilter === "All Status") {
      return TAB_COUNTS[activeTab];
    }
    return filteredEnrollments.length;
  }, [activeTab, search, statusFilter, enrollmentStartDate, expiryStartDate, filteredEnrollments.length]);

  // Handle Sort Toggle
  const handleSort = useCallback((key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
  }, []);

  // Handle Reset Filters
  const handleResetFilters = useCallback(() => {
    setActiveTab("All");
    setSearch("");
    setStatusFilter("All Status");
    setEnrollmentStartDate("");
    setEnrollmentEndDate("");
    setExpiryStartDate("");
    setExpiryEndDate("");
    setCurrentPage(1);
    setSortConfig({ key: null, direction: "asc" });
  }, []);

  // Handle Tab Change
  const handleTabChange = useCallback((tabId) => {
    setActiveTab(tabId);
    setCurrentPage(1);
  }, []);

  // Handle Open View Modal
  const handleView = useCallback((enrollment) => {
    setSelectedEnrollment(enrollment);
    setIsModalOpen(true);
  }, []);

  // Handle Update Status from Modal
  const handleUpdateStatus = useCallback((id, nextStatus) => {
    setEnrollments((prev) =>
      prev.map((item) =>
        item.uniqueId === id || item.id === id
          ? { ...item, status: nextStatus }
          : item
      )
    );
    setSelectedEnrollment((prev) =>
      prev ? { ...prev, status: nextStatus } : null
    );
  }, []);

  // Handle CSV Export
  const handleExport = useCallback(() => {
    if (!sortedEnrollments.length) return;

    const headers = [
      "S.No.",
      "Unique ID",
      "Name",
      "Email ID",
      "Mobile No.",
      "Subscription Plan",
      "Enrollment Date",
      "Expiry Date",
      "Status",
    ];

    const rows = sortedEnrollments.map((item, idx) => [
      idx + 1,
      `"${item.uniqueId}"`,
      `"${item.name}"`,
      `"${item.email}"`,
      `"${item.mobile}"`,
      `"${item.subscriptionPlan}"`,
      `"${item.enrollmentDate}"`,
      `"${item.expiryDate}"`,
      `"${item.status}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `career-support-enrollments-${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [sortedEnrollments]);

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      {/* Top Header */}
      <AdminPageHeader
        title="Career Support Management"
        subtitle="Manage student career support enrollments, subscriptions, and validity status."
        icon={HeadphonesIcon}
      />

      {/* ================= 4 STAT CARDS ================= */}
      <StatsCards stats={stats} />

      {/* ================= FILTER TABS BAR ================= */}
      <FilterTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
        counts={tabCounts}
      />

      {/* ================= MAIN TABLE CARD ================= */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-2xs">
        {/* CONTROLS BAR: SEARCH, DATES, STATUS, RESET, EXPORT */}
        <FiltersBar
          search={search}
          onSearchChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
          statusFilter={statusFilter}
          onStatusChange={(val) => {
            setStatusFilter(val);
            setCurrentPage(1);
          }}
          enrollmentStartDate={enrollmentStartDate}
          enrollmentEndDate={enrollmentEndDate}
          onEnrollmentDateChange={(start, end) => {
            setEnrollmentStartDate(start);
            setEnrollmentEndDate(end);
            setCurrentPage(1);
          }}
          expiryStartDate={expiryStartDate}
          expiryEndDate={expiryEndDate}
          onExpiryDateChange={(start, end) => {
            setExpiryStartDate(start);
            setExpiryEndDate(end);
            setCurrentPage(1);
          }}
          onResetFilters={handleResetFilters}
          onExport={handleExport}
        />

        {/* ENROLLMENTS DATA TABLE */}
        <EnrollmentsTable
          enrollments={paginatedEnrollments}
          onView={handleView}
          sortConfig={sortConfig}
          onSort={handleSort}
          currentPage={currentPage}
          totalItems={displayTotalCount}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* ================= VIEW ENROLLMENT DETAIL MODAL ================= */}
      <ViewEnrollmentModal
        isOpen={isModalOpen}
        enrollment={selectedEnrollment}
        onClose={() => setIsModalOpen(false)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
