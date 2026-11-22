import { useState, useMemo, useCallback } from "react";
import toast from "react-hot-toast";
import RecruiterEnquiriesStats from "./components/RecruiterEnquiriesStats";
import RecruiterEnquiriesFilter from "./components/RecruiterEnquiriesFilter";
import RecruiterEnquiriesTable from "./components/RecruiterEnquiriesTable";
import RecruiterEnquiryModal from "./components/RecruiterEnquiryModal";
import { INITIAL_RECRUITER_ENQUIRIES } from "./data/mockRecruiterEnquiries";

export default function RecruiterEnquiries() {
  const [enquiries, setEnquiries] = useState(INITIAL_RECRUITER_ENQUIRIES);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [recruiterName, setRecruiterName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Live Stats
  const stats = useMemo(() => {
    const total = enquiries.length;
    const pending = enquiries.filter((e) => e.status === "Pending").length;
    const resolved = enquiries.filter((e) => e.status === "Resolved").length;
    return { total, pending, resolved };
  }, [enquiries]);

  // Filtering Logic
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      // Recruiter Name Filter
      if (
        recruiterName.trim() &&
        !item.recruiterName.toLowerCase().includes(recruiterName.toLowerCase().trim())
      ) {
        return false;
      }

      // Company Name Filter
      if (
        companyName.trim() &&
        !item.companyName.toLowerCase().includes(companyName.toLowerCase().trim())
      ) {
        return false;
      }

      // General Search Filter
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase().trim();
        const matchesId = item.uniqueId?.toLowerCase().includes(term);
        const matchesName = item.recruiterName?.toLowerCase().includes(term);
        const matchesCompany = item.companyName?.toLowerCase().includes(term);
        const matchesEmail = item.email?.toLowerCase().includes(term);
        const matchesMobile = item.mobile?.toLowerCase().includes(term);
        const matchesSubject = item.subject?.toLowerCase().includes(term);
        const matchesCategory = item.category?.toLowerCase().includes(term);

        if (
          !matchesId &&
          !matchesName &&
          !matchesCompany &&
          !matchesEmail &&
          !matchesMobile &&
          !matchesSubject &&
          !matchesCategory
        ) {
          return false;
        }
      }

      // From Date Filter
      if (fromDate && item.rawDate && item.rawDate < fromDate) {
        return false;
      }

      // To Date Filter
      if (toDate && item.rawDate && item.rawDate > toDate) {
        return false;
      }

      return true;
    });
  }, [enquiries, recruiterName, companyName, searchTerm, fromDate, toDate]);

  // Paginated Sliced Data
  const paginatedEnquiries = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredEnquiries.slice(start, start + rowsPerPage);
  }, [filteredEnquiries, currentPage, rowsPerPage]);

  const handlePageChange = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const handleRowsPerPageChange = useCallback((newRows) => {
    setRowsPerPage(newRows);
    setCurrentPage(1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFromDate("");
    setToDate("");
    setRecruiterName("");
    setCompanyName("");
    setSearchTerm("");
    setCurrentPage(1);
  }, []);

  const handleViewDetails = useCallback((enquiry) => {
    setSelectedEnquiry(enquiry);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedEnquiry(null);
  }, []);

  const handleToggleStatus = useCallback((id) => {
    setEnquiries((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStatus = item.status === "Pending" ? "Resolved" : "Pending";
          toast.success(
            `Enquiry ${item.uniqueId} marked as ${newStatus}`
          );
          return { ...item, status: newStatus };
        }
        return item;
      })
    );
    setSelectedEnquiry((prev) =>
      prev && prev.id === id
        ? {
            ...prev,
            status: prev.status === "Pending" ? "Resolved" : "Pending",
          }
        : prev
    );
  }, []);

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
          Recruiter Enquiries
        </h1>
        <p className="text-xs text-[#64748B] mt-1 font-normal">
          View and manage enquiries submitted by recruiters and companies.
        </p>
      </div>

      {/* 1. Stat Cards */}
      <RecruiterEnquiriesStats stats={stats} />

      {/* 2. Filter Form */}
      <RecruiterEnquiriesFilter
        fromDate={fromDate}
        setFromDate={setFromDate}
        toDate={toDate}
        setToDate={setToDate}
        recruiterName={recruiterName}
        setRecruiterName={setRecruiterName}
        companyName={companyName}
        setCompanyName={setCompanyName}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={() => setCurrentPage(1)}
        onReset={handleResetFilters}
      />

      {/* 3. All Enquiries Table with Pagination */}
      <RecruiterEnquiriesTable
        enquiries={paginatedEnquiries}
        totalItems={filteredEnquiries.length}
        currentPage={currentPage}
        rowsPerPage={rowsPerPage}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
        onViewDetails={handleViewDetails}
      />

      {/* 4. View Details Modal */}
      <RecruiterEnquiryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        enquiry={selectedEnquiry}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
}
