import React, { useState, useMemo } from "react";

// Data
import { DUMMY_DATA, STATS, ROWS_PER_PAGE_DEFAULT, } from "./Components/data";

// Components
import StatCard from "./Components/StatCard";
import Toolbar from "./Components/Toolbar";
import InternshipTable from "./Components/InternshipTable";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import EnquiryModal from "./Components/Modal";

// ── Export helper ────────────────────────────────────────────────────────────
function exportToCSV(data) {
  if (!data || data.length === 0) return;

  const headers = ["S.No", "Name", "Email", "Phone", "Status", "Days"];
  const rows = data.map((r) => [r.sno, r.name, r.email, r.phone, r.status, `${r.days} Days`]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "enroll_internship_data.csv");
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// ────────────────────────────────────────────────────────────────────────────

export default function EnrollInternshipProgram() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(ROWS_PER_PAGE_DEFAULT);

  // Modal state
  const [selectedRow, setSelectedRow] = useState(null);

  // ── Filtered data ────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return DUMMY_DATA.filter((row) => {
      const matchesStatus = statusFilter === "ALL" || row.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q || row.name.toLowerCase().includes(q) || row.email.toLowerCase().includes(q) || row.phone.toLowerCase().includes(q) || row.status.toLowerCase().includes(q) ;
      return matchesStatus && matchesSearch;
    });
  }, [search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * rowsPerPage;
  const pageRows = filtered.slice(startIdx, startIdx + rowsPerPage);

  // ── Handlers ─────────────────────────────────────────────────────────────
  function handleSearchChange(v) {
    setSearch(v);
    setPage(1);
  }

  function handleStatusChange(v) {
    setStatusFilter(v);
    setPage(1);
  }

  function handleRowsPerPageChange(v) {
    setRowsPerPage(v);
    setPage(1);
  }

  function handleExport() {
    exportToCSV(filtered);
  }

  // Modal handlers
  function handleViewProfile(row) {
    setSelectedRow(row);
  }

  function handleModalClose() {
    setSelectedRow(null);
  }

  function handleStatusChangeInModal(sno, newStatus) {
    // Update the status in local state is not needed since DUMMY_DATA is static,
    // but we update selectedRow so the modal reflects the change immediately.
    setSelectedRow((prev) => (prev ? { ...prev, status: newStatus } : prev));
  }

  return (
    <div className="min-h-screen bg-[#E7EEF8] p-3 sm:p-6">
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        {/* Title — visible on mobile only */}
        <h1 className="text-lg sm:text-2xl font-bold text-blue-900 sm:hidden">
          Enroll- Internship Program
        </h1>

        {/* Stat cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {STATS.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </div>

        {/* Main panel */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-3 sm:p-5">
          <Toolbar
            search={search}
            onSearchChange={handleSearchChange}
            statusFilter={statusFilter}
            onStatusChange={handleStatusChange}
            onExport={handleExport}
          />

          <InternshipTable rows={pageRows} onViewProfile={handleViewProfile} />

          <CommonPagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filtered.length}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </div>
      </div>

      {/* Enquiry Modal */}
      <EnquiryModal
        row={selectedRow}
        onClose={handleModalClose}
        onStatusChange={handleStatusChangeInModal}
      />
    </div>
  );
}