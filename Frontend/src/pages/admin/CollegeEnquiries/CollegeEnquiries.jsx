import React, { useState, useMemo, useCallback } from "react";
import {
  INITIAL_COLLEGE_STATS,
  INITIAL_COLLEGE_ENQUIRIES,
} from "./data/mockCollegeEnquiries";
import CollegeStatsCards from "./components/CollegeStatsCards";
import CollegeEnquiriesTable from "./components/CollegeEnquiriesTable";
import CollegeDetailModal from "./components/CollegeDetailModal";

export default function CollegeEnquiries() {
  const [stats, setStats] = useState(INITIAL_COLLEGE_STATS);
  const [enquiries, setEnquiries] = useState(INITIAL_COLLEGE_ENQUIRIES);

  // Filters state
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [requirementFilter, setRequirementFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");

  // State options
  const [statesList] = useState([
    "Madhya Pradesh",
    "Maharashtra",
    "Delhi",
    "Karnataka",
    "Uttar Pradesh",
  ]);

  // Modals state
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Filtered enquiries
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      // 1. Search filter across College, TPO, Email, City
      if (search.trim()) {
        const query = search.toLowerCase();
        const matchCollege = item.collegeName?.toLowerCase().includes(query);
        const matchTpo = item.tpoName?.toLowerCase().includes(query);
        const matchEmail =
          item.collegeEmail?.toLowerCase().includes(query) ||
          item.tpoEmail?.toLowerCase().includes(query);
        const matchCity = item.city?.toLowerCase().includes(query);
        const matchState = item.state?.toLowerCase().includes(query);
        const matchId = item.id?.toLowerCase().includes(query);

        if (
          !matchCollege &&
          !matchTpo &&
          !matchEmail &&
          !matchCity &&
          !matchState &&
          !matchId
        ) {
          return false;
        }
      }

      // 2. Status filter
      if (statusFilter !== "All" && item.status !== statusFilter) {
        return false;
      }

      // 3. Requirement filter
      if (
        requirementFilter !== "All" &&
        !item.requirements.some((r) =>
          r.toLowerCase().includes(requirementFilter.toLowerCase())
        )
      ) {
        return false;
      }

      // 4. State filter
      if (stateFilter !== "All" && item.state !== stateFilter) {
        return false;
      }

      return true;
    });
  }, [enquiries, search, statusFilter, requirementFilter, stateFilter]);

  // Handlers
  const handleOpenDetailModal = useCallback((enquiry) => {
    setSelectedEnquiry(enquiry);
    setIsDetailModalOpen(true);
  }, []);

  const handleCloseDetailModal = useCallback(() => {
    setIsDetailModalOpen(false);
    setSelectedEnquiry(null);
  }, []);

  const handleUpdateStatus = useCallback((id, newStatus, newNotes) => {
    setEnquiries((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: newStatus,
              notes: newNotes !== undefined ? newNotes : item.notes,
            }
          : item
      )
    );
  }, []);


  // CSV Export
  const handleExportCSV = useCallback(() => {
    if (!filteredEnquiries.length) return;

    const headers = [
      "S.No.",
      "College / Institution Name",
      "State",
      "College Email",
      "College Contact",
      "TPO Name",
      "TPO Email",
      "TPO Contact",
      "City",
      "Placement Strength",
      "Internship Strength",
      "Requirements",
      "Submitted Date",
      "Status",
      "Notes",
    ];

    const rows = filteredEnquiries.map((e, idx) => [
      idx + 1,
      `"${e.collegeName}"`,
      `"${e.state}"`,
      `"${e.collegeEmail}"`,
      `"${e.collegeContact}"`,
      `"${e.tpoName}"`,
      `"${e.tpoEmail}"`,
      `"${e.tpoContact}"`,
      `"${e.city}"`,
      `"${e.placementStrength}"`,
      `"${e.internshipStrength}"`,
      `"${e.requirements.join(", ")}"`,
      `"${e.submittedDate}"`,
      `"${e.status}"`,
      `"${(e.notes || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `college-enquiries-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredEnquiries]);

  return (
    <div className="w-full space-y-6 max-w-7xl mx-auto pb-10 font-['Inter',sans-serif]">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            TPO &amp; College List
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage registered colleges, TPO contact details, student placement capacities, and hiring tie-ups.
          </p>
        </div>
      </div>

      {/* 4 STATS CARDS */}
      <CollegeStatsCards stats={stats} />

      {/* MAIN TABLE WITH TOOLBAR */}
      <CollegeEnquiriesTable
        enquiries={filteredEnquiries}
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        requirementFilter={requirementFilter}
        onRequirementFilterChange={setRequirementFilter}
        stateFilter={stateFilter}
        onStateFilterChange={setStateFilter}
        states={statesList}
        onViewDetails={handleOpenDetailModal}
        onExportCSV={handleExportCSV}
      />

      {/* DETAIL MODAL */}
      <CollegeDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleCloseDetailModal}
        enquiry={selectedEnquiry}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
