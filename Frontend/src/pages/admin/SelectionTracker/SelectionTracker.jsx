import React, { useState, useMemo } from "react";
import SelectionTrackerHeader from "./components/SelectionTrackerHeader";
import SelectionTrackerKpiCards from "./components/SelectionTrackerKpiCards";
import SelectionTrackerTabs from "./components/SelectionTrackerTabs";
import SelectionTrackerFilters from "./components/SelectionTrackerFilters";
import SelectionTrackerTable from "./components/SelectionTrackerTable";
import SelectionDetailModal from "./components/SelectionDetailModal";
import { INITIAL_SELECTIONS, SELECTION_TABS } from "./data/mockSelectionData";

const INITIAL_FILTER_STATE = {
  search: "",
  company: "All companies",
  location: "All locations",
  workMode: "All work modes",
  joiningStatus: "All statuses",
  dateFrom: "",
  dateTo: "",
  compensationType: "All types",
  recruiter: "All recruiters",
};

export default function SelectionTracker() {
  const [selections] = useState(INITIAL_SELECTIONS);
  const [activeTab, setActiveTab] = useState("all");
  const [filters, setFilters] = useState(INITIAL_FILTER_STATE);
  const [appliedFilters, setAppliedFilters] = useState(INITIAL_FILTER_STATE);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Active tab object
  const currentTab = useMemo(
    () => SELECTION_TABS.find((t) => t.id === activeTab) || SELECTION_TABS[0],
    [activeTab]
  );

  // Filter change handler
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Apply filters button
  const handleApplyFilters = () => {
    setAppliedFilters({ ...filters });
  };

  // Reset filters (resets search, dropdowns, and tab)
  const handleResetFilters = () => {
    setFilters(INITIAL_FILTER_STATE);
    setAppliedFilters(INITIAL_FILTER_STATE);
    setActiveTab("all");
  };

  // Tab switch - immediately updates active tab
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  // Filtered records for Table
  const filteredSelections = useMemo(() => {
    return selections.filter((item) => {
      // 1. Tab filter: matches tab id ("Internship", "Company Job Posting", "Premium Opportunities")
      if (activeTab !== "all" && item.selectionType !== activeTab) {
        return false;
      }

      // 2. Search query (search across name, id, mobile, email, company, role, recruiter)
      if (appliedFilters.search.trim()) {
        const query = appliedFilters.search.toLowerCase().trim();
        const matches =
          item.studentName.toLowerCase().includes(query) ||
          item.studentId.toLowerCase().includes(query) ||
          item.mobileNo.includes(query) ||
          item.email.toLowerCase().includes(query) ||
          item.companyName.toLowerCase().includes(query) ||
          item.role.toLowerCase().includes(query) ||
          item.recruiterName.toLowerCase().includes(query);
        if (!matches) return false;
      }

      // 3. Dropdowns
      if (
        appliedFilters.company !== "All companies" &&
        item.companyName !== appliedFilters.company
      ) {
        return false;
      }

      if (
        appliedFilters.location !== "All locations" &&
        item.location !== appliedFilters.location
      ) {
        return false;
      }

      if (
        appliedFilters.workMode !== "All work modes" &&
        item.workMode !== appliedFilters.workMode
      ) {
        return false;
      }

      if (
        appliedFilters.joiningStatus !== "All statuses" &&
        item.joiningStatus !== appliedFilters.joiningStatus
      ) {
        return false;
      }

      if (
        appliedFilters.compensationType !== "All types" &&
        item.compensationType !== appliedFilters.compensationType
      ) {
        return false;
      }

      if (
        appliedFilters.recruiter !== "All recruiters" &&
        item.recruiterName !== appliedFilters.recruiter
      ) {
        return false;
      }

      // 4. Dates
      if (appliedFilters.dateFrom && item.selectionDate < appliedFilters.dateFrom) {
        return false;
      }

      if (appliedFilters.dateTo && item.selectionDate > appliedFilters.dateTo) {
        return false;
      }

      return true;
    });
  }, [selections, activeTab, appliedFilters]);

  // Compute KPI Stats dynamically based on current selected tab (All, Internships, Jobs, Premium)
  const stats = useMemo(() => {
    // Current category records scoped to the active tab
    const categoryRecords = selections.filter((item) => {
      if (activeTab !== "all") {
        return item.selectionType === activeTab;
      }
      return true;
    });

    const uniqueStudentIds = new Set(categoryRecords.map((r) => r.studentId));
    const totalUnique = uniqueStudentIds.size;

    // Today (2026-10-28)
    const todayRecords = categoryRecords.filter(
      (r) => r.selectionDate === "2026-10-28"
    );
    const todayUnique = new Set(todayRecords.map((r) => r.studentId)).size;

    // This Month (2026-10)
    const monthRecords = categoryRecords.filter((r) =>
      r.selectionDate.startsWith("2026-10")
    );
    const monthUnique = new Set(monthRecords.map((r) => r.studentId)).size;

    // This Year (2026)
    const yearRecords = categoryRecords.filter((r) =>
      r.selectionDate.startsWith("2026")
    );
    const yearUnique = new Set(yearRecords.map((r) => r.studentId)).size;

    // Tab-specific Average Offered Calculation
    let avgOfferedDisplay = "₹0";
    let avgOfferedSubtitle = "No offers";

    if (activeTab === "Internship") {
      // Monthly stipends for internships
      const stipendRecords = categoryRecords.filter(
        (r) => r.compensationAmount > 0
      );
      if (stipendRecords.length > 0) {
        const avgStipend = Math.round(
          stipendRecords.reduce((sum, r) => sum + r.compensationAmount, 0) /
            stipendRecords.length
        );
        avgOfferedDisplay = `₹${avgStipend.toLocaleString("en-IN")}`;
        avgOfferedSubtitle = `Average monthly stipend · ${stipendRecords.length} offers`;
      }
    } else {
      // Annual CTC for Job Postings, Premium Opportunities & All
      const ctcOffers = categoryRecords.filter(
        (r) => r.compensationType === "Annual CTC" && r.annualCtc > 0
      );
      if (ctcOffers.length > 0) {
        const avgCtc = Math.round(
          ctcOffers.reduce((sum, r) => sum + r.annualCtc, 0) / ctcOffers.length
        );
        avgOfferedDisplay = `₹${avgCtc.toLocaleString("en-IN")}`;
        avgOfferedSubtitle = `Average annual CTC · ${ctcOffers.length} offers`;
      }
    }

    // Dynamic Subtitle descriptions based on active tab
    const categoryLabel =
      activeTab === "all"
        ? "this category"
        : activeTab === "Internship"
        ? "internships"
        : activeTab === "Company Job Posting"
        ? "job postings"
        : "premium opportunities";

    return {
      totalUnique,
      todayUnique,
      monthUnique,
      yearUnique,
      totalSubtitle: `Unique students in ${categoryLabel}`,
      todaySubtitle: "Unique students selected today",
      monthSubtitle: "Unique students selected this month",
      yearSubtitle: "Unique students selected this year",
      avgOfferedDisplay,
      avgOfferedSubtitle,
    };
  }, [selections, activeTab]);

  // Unique students count in current filtered table
  const uniqueFilteredStudentsCount = useMemo(() => {
    return new Set(filteredSelections.map((r) => r.studentId)).size;
  }, [filteredSelections]);

  // CSV Export utility
  const downloadCsv = (dataList, filename) => {
    if (!dataList || dataList.length === 0) return;

    const headers = [
      "S. No.",
      "Student Name",
      "Student ID",
      "Mobile No.",
      "Email ID",
      "Selection Type",
      "Company Name",
      "Recruiter Name",
      "Role / Profile",
      "Selection Date",
      "Offered Compensation",
      "Compensation Type",
      "Location",
      "Work Mode",
      "Joining Status",
    ];

    const rows = dataList.map((item, index) => [
      index + 1,
      `"${item.studentName.replace(/"/g, '""')}"`,
      `"${item.studentId}"`,
      `"${item.mobileNo}"`,
      `"${item.email}"`,
      `"${item.selectionType}"`,
      `"${item.companyName.replace(/"/g, '""')}"`,
      `"${item.recruiterName.replace(/"/g, '""')}"`,
      `"${item.role.replace(/"/g, '""')}"`,
      `"${item.selectionDateDisplay}"`,
      `"${item.offeredCompensation}"`,
      `"${item.compensationType}"`,
      `"${item.location}"`,
      `"${item.workMode}"`,
      `"${item.joiningStatus}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExportAll = () => {
    const filename =
      activeTab === "all"
        ? `all_student_selections_${Date.now()}.csv`
        : `${activeTab.toLowerCase().replace(/\s+/g, "_")}_selections_${Date.now()}.csv`;
    downloadCsv(filteredSelections, filename);
  };

  const handleExportFiltered = () => {
    downloadCsv(
      filteredSelections,
      `filtered_student_selections_${Date.now()}.csv`
    );
  };

  // Open detail modal
  const handleOpenDetails = (record) => {
    setSelectedRecord(record);
    setIsModalOpen(true);
  };

  const handleCloseDetails = () => {
    setIsModalOpen(false);
    setSelectedRecord(null);
  };

  return (
    <div className="w-full space-y-6 max-w-7xl mx-auto pb-10">
      {/* 1. Header */}
      <SelectionTrackerHeader
        onResetFilters={handleResetFilters}
        onExportCsv={handleExportAll}
      />

      {/* 2. KPI Cards (Updates dynamically on Tab click!) */}
      <SelectionTrackerKpiCards stats={stats} />

      {/* 3. Main Card Container containing Tabs, Filters & Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-2xs overflow-hidden">
        {/* Tabs Bar */}
        <SelectionTrackerTabs
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />

        {/* Filters and Sub-header */}
        <SelectionTrackerFilters
          activeTabTitle={currentTab.label}
          recordsCount={filteredSelections.length}
          uniqueCount={uniqueFilteredStudentsCount}
          filters={filters}
          onFilterChange={handleFilterChange}
          onApplyFilters={handleApplyFilters}
          onExportFiltered={handleExportFiltered}
        />

        {/* Selection Table */}
        <SelectionTrackerTable
          selections={filteredSelections}
          onViewDetails={handleOpenDetails}
        />
      </div>

      {/* Details Modal */}
      <SelectionDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseDetails}
        selection={selectedRecord}
      />
    </div>
  );
}
