import React, { useState, useMemo, useCallback } from "react";
import {
  INITIAL_COMPANY_STATS,
  INITIAL_COMPANY_ENQUIRIES,
} from "./data/mockCompanyEnquiries";
import CompanyStatsCards from "./components/CompanyStatsCards";
import CompanyEnquiriesFilter from "./components/CompanyEnquiriesFilter";
import CompanyEnquiriesTable from "./components/CompanyEnquiriesTable";
import CompanyDetailModal from "./components/CompanyDetailModal";
import CompanyEditModal from "./components/CompanyEditModal";

const INITIAL_FILTERS = {
  search: "",
  hiringType: "All types",
  country: "All countries",
  jobLocation: "All locations",
  experience: "All experience",
  timeline: "Any timeline",
  dateFrom: "",
  dateTo: "",
  minOpenings: "Any number",
};

export default function CompanyEnquiries() {
  const [stats, setStats] = useState(INITIAL_COMPANY_STATS);
  const [enquiries, setEnquiries] = useState(INITIAL_COMPANY_ENQUIRIES);

  // Active filter state
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(INITIAL_FILTERS);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Modals state
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Filter change handlers
  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setAppliedFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  };

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
    setCurrentPage(1);
  };

  // Filtered enquiries computation
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      // 1. Search text across Company, Contact, Email, Mobile, Role
      if (appliedFilters.search.trim()) {
        const q = appliedFilters.search.toLowerCase();
        const matchCompany = item.companyName?.toLowerCase().includes(q);
        const matchContact = item.contactPerson?.toLowerCase().includes(q);
        const matchEmail = item.workEmail?.toLowerCase().includes(q);
        const matchMobile = item.mobileNo?.toLowerCase().includes(q);
        const matchRole = item.jobRole?.toLowerCase().includes(q);
        const matchLocation = item.jobLocation?.toLowerCase().includes(q);

        if (
          !matchCompany &&
          !matchContact &&
          !matchEmail &&
          !matchMobile &&
          !matchRole &&
          !matchLocation
        ) {
          return false;
        }
      }

      // 2. Hiring type
      if (
        appliedFilters.hiringType !== "All types" &&
        item.hiringType !== appliedFilters.hiringType
      ) {
        return false;
      }

      // 3. Country
      if (
        appliedFilters.country !== "All countries" &&
        item.country !== appliedFilters.country
      ) {
        return false;
      }

      // 4. Job Location
      if (
        appliedFilters.jobLocation !== "All locations" &&
        item.jobLocation !== appliedFilters.jobLocation
      ) {
        return false;
      }

      // 5. Experience
      if (
        appliedFilters.experience !== "All experience" &&
        item.experienceRequired !== appliedFilters.experience
      ) {
        return false;
      }

      // 6. Timeline
      if (
        appliedFilters.timeline !== "Any timeline" &&
        item.timeline !== appliedFilters.timeline
      ) {
        return false;
      }

      // 7. Minimum openings
      if (appliedFilters.minOpenings !== "Any number") {
        const minVal = parseInt(appliedFilters.minOpenings, 10);
        if (Number(item.openings) < minVal) {
          return false;
        }
      }

      return true;
    });
  }, [enquiries, appliedFilters]);

  // Paginated list
  const totalPages = Math.ceil(filteredEnquiries.length / rowsPerPage) || 1;
  const paginatedEnquiries = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredEnquiries.slice(start, start + rowsPerPage);
  }, [filteredEnquiries, currentPage, rowsPerPage]);

  // Handlers for Modals
  const handleViewDetails = useCallback((enquiry) => {
    setSelectedEnquiry(enquiry);
    setIsDetailModalOpen(true);
  }, []);

  const handleEditEnquiry = useCallback((enquiry) => {
    setSelectedEnquiry(enquiry);
    setIsEditModalOpen(true);
  }, []);

  const handleSaveEdit = useCallback((id, updatedData) => {
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updatedData } : item))
    );
  }, []);

  // CSV Export
  const handleExportCSV = useCallback(() => {
    if (!filteredEnquiries.length) return;

    const headers = [
      "S. No.",
      "Company Name",
      "Contact Person",
      "Work Email",
      "Mobile No.",
      "Company Website",
      "Company Address",
      "Country",
      "Enquiry Date",
      "Hiring Type",
      "Job Role",
      "No. of Openings",
      "Job Location",
      "Experience Required",
      "Salary / Stipend Range",
      "Expected Hiring Timeline",
      "Notes",
    ];

    const rows = filteredEnquiries.map((e, idx) => [
      idx + 1,
      `"${e.companyName}"`,
      `"${e.contactPerson}"`,
      `"${e.workEmail}"`,
      `"${e.mobileNo}"`,
      `"${e.companyWebsite}"`,
      `"${e.companyAddress}"`,
      `"${e.country}"`,
      `"${e.enquiryDate}"`,
      `"${e.hiringType}"`,
      `"${e.jobRole}"`,
      `"${e.openings}"`,
      `"${e.jobLocation}"`,
      `"${e.experienceRequired}"`,
      `"${e.salaryRange}"`,
      `"${e.timeline}"`,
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
      `company-enquiries-${new Date().toISOString().split("T")[0]}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredEnquiries]);

  return (
    <div className="w-full space-y-6 max-w-7xl mx-auto pb-10">
      {/* 4 STATS CARDS */}
      <CompanyStatsCards stats={stats} />

      {/* FILTER BAR CARD */}
      <CompanyEnquiriesFilter
        filters={filters}
        onChangeFilter={handleFilterChange}
        onResetFilters={handleResetFilters}
        onApplyFilters={handleApplyFilters}
      />

      {/* TABLE SECTION */}
      <CompanyEnquiriesTable
        enquiries={paginatedEnquiries}
        totalCount={filteredEnquiries.length}
        onViewDetails={handleViewDetails}
        onEditEnquiry={handleEditEnquiry}
        onExportCSV={handleExportCSV}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* DETAIL MODAL */}
      <CompanyDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        enquiry={selectedEnquiry}
      />

      {/* EDIT MODAL */}
      <CompanyEditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        enquiry={selectedEnquiry}
        onSave={handleSaveEdit}
      />
    </div>
  );
}
