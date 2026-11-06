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
  enquiryDate: "",
  minOpenings: "Any number",
};

export default function CompanyEnquiries() {
  const [stats, setStats] = useState(INITIAL_COMPANY_STATS);
  const [enquiries, setEnquiries] = useState(INITIAL_COMPANY_ENQUIRIES);

  // Active filter state - single source of truth for instant multi-filtering
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // Modals state
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Filter change handlers (instant real-time multi-filter)
  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  };

  // Filtered enquiries computation - applies all selected filters simultaneously
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      // 1. Search text across Company, Contact, Email, Mobile, Role, Location, Date
      if (filters.search && filters.search.trim()) {
        const q = filters.search.toLowerCase().trim();
        const matchCompany = item.companyName?.toLowerCase().includes(q);
        const matchContact = item.contactPerson?.toLowerCase().includes(q);
        const matchEmail = item.workEmail?.toLowerCase().includes(q);
        const matchMobile = item.mobileNo?.toLowerCase().includes(q);
        const matchRole = item.jobRole?.toLowerCase().includes(q);
        const matchLocation = item.jobLocation?.toLowerCase().includes(q);
        const matchDate = item.enquiryDate?.toLowerCase().includes(q) || item.isoDate?.includes(q);

        if (
          !matchCompany &&
          !matchContact &&
          !matchEmail &&
          !matchMobile &&
          !matchRole &&
          !matchLocation &&
          !matchDate
        ) {
          return false;
        }
      }

      // 2. Hiring type
      if (
        filters.hiringType !== "All types" &&
        item.hiringType !== filters.hiringType
      ) {
        return false;
      }

      // 3. Country
      if (
        filters.country !== "All countries" &&
        item.country !== filters.country
      ) {
        return false;
      }

      // 4. Job Location
      if (
        filters.jobLocation !== "All locations" &&
        item.jobLocation !== filters.jobLocation
      ) {
        return false;
      }

      // 5. Experience
      if (filters.experience !== "All experience") {
        const target = (filters.experience || "").replace(/[\u2013\u2014]/g, "-").toLowerCase();
        const current = (item.experienceRequired || "").replace(/[\u2013\u2014]/g, "-").toLowerCase();
        if (target !== current) {
          return false;
        }
      }

      // 6. Timeline
      if (filters.timeline !== "Any timeline") {
        const target = (filters.timeline || "").replace(/[\u2013\u2014]/g, "-").toLowerCase();
        const current = (item.timeline || "").replace(/[\u2013\u2014]/g, "-").toLowerCase();
        if (target !== current) {
          return false;
        }
      }

      // 7. Single Enquiry Date filter (matches ISO 2026-10-22 or formatted 22-10-2026)
      if (filters.enquiryDate) {
        const filterDateNorm = filters.enquiryDate.trim();
        const matchIso = item.isoDate === filterDateNorm;
        const matchFormatted = item.enquiryDate === filterDateNorm;
        const parts = filterDateNorm.split("-");
        let matchConverted = false;
        if (parts.length === 3 && parts[0].length === 4) {
          const ddmmyyyy = `${parts[2]}-${parts[1]}-${parts[0]}`;
          matchConverted = item.enquiryDate === ddmmyyyy;
        }
        if (!matchIso && !matchFormatted && !matchConverted) {
          return false;
        }
      }

      // 8. Minimum openings
      if (filters.minOpenings !== "Any number") {
        const minVal = parseInt(filters.minOpenings, 10);
        if (Number(item.openings) < minVal) {
          return false;
        }
      }

      return true;
    });
  }, [enquiries, filters]);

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
      `managed-hiring-enquiries-${new Date().toISOString().split("T")[0]}.csv`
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
            Managed Hiring Enquiries
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track and manage corporate hiring enquiries, company requirements, and placement timelines.
          </p>
        </div>
      </div>

      {/* 4 STATS CARDS */}
      <CompanyStatsCards stats={stats} />

      {/* FILTER BAR CARD */}
      <CompanyEnquiriesFilter
        filters={filters}
        onChangeFilter={handleFilterChange}
        onResetFilters={handleResetFilters}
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
