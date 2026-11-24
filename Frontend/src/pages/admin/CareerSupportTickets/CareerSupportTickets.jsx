import { useState, useMemo, useCallback } from "react";
import toast from "react-hot-toast";
import { ArrowDownToLine } from "lucide-react";
import { exportToCsv } from "../../../components/admin/common";
import TicketStatsCards from "./components/TicketStatsCards";
import TicketFilters from "./components/TicketFilters";
import TicketTable from "./components/TicketTable";
import TicketDetailsModal from "./components/TicketDetailsModal";
import { INITIAL_CAREER_TICKETS, MOCK_TICKET_STATS } from "./data/mockTicketData";

export default function CareerSupportTickets() {
  const [tickets, setTickets] = useState(INITIAL_CAREER_TICKETS);
  const [stats, setStats] = useState(MOCK_TICKET_STATS);

  // Filters State
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [lookingForFilter, setLookingForFilter] = useState("All");
  const [passingYearFilter, setPassingYearFilter] = useState("All");
  const [stateFilter, setStateFilter] = useState("All");
  const [degreeFilter, setDegreeFilter] = useState("All");

  // Pagination & Modal State
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Dynamic Filtering Logic
  const filteredTickets = useMemo(() => {
    return tickets.filter((item) => {
      // Search
      if (search.trim()) {
        const query = search.toLowerCase().trim();
        const matchesName = item.studentName?.toLowerCase().includes(query);
        const matchesId = item.uniqueId?.toLowerCase().includes(query);
        const matchesMobile = item.mobile?.toLowerCase().includes(query);
        const matchesEmail = item.email?.toLowerCase().includes(query);
        const matchesSubject = item.subject?.toLowerCase().includes(query);
        const matchesRole = item.lookingForRole?.toLowerCase().includes(query);

        if (!matchesName && !matchesId && !matchesMobile && !matchesEmail && !matchesSubject && !matchesRole) {
          return false;
        }
      }

      // Status
      if (statusFilter !== "All" && item.status !== statusFilter) {
        return false;
      }

      // Availability Slot
      if (availabilityFilter !== "All" && item.availability !== availabilityFilter) {
        return false;
      }

      // Looking For
      if (lookingForFilter !== "All" && item.lookingFor !== lookingForFilter) {
        return false;
      }

      // Passing Year
      if (passingYearFilter !== "All" && item.passingYear !== passingYearFilter) {
        return false;
      }

      // State (checks current, birthplace or college state)
      if (
        stateFilter !== "All" &&
        item.currentState !== stateFilter &&
        item.birthplaceState !== stateFilter &&
        item.collegeState !== stateFilter
      ) {
        return false;
      }

      // Degree
      if (degreeFilter !== "All" && item.degree !== degreeFilter) {
        return false;
      }

      return true;
    });
  }, [
    tickets,
    search,
    statusFilter,
    availabilityFilter,
    lookingForFilter,
    passingYearFilter,
    stateFilter,
    degreeFilter,
  ]);

  // Paginated Data
  const paginatedTickets = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredTickets.slice(start, start + rowsPerPage);
  }, [filteredTickets, currentPage, rowsPerPage]);

  const handleClearFilters = useCallback(() => {
    setSearch("");
    setStatusFilter("All");
    setAvailabilityFilter("All");
    setLookingForFilter("All");
    setPassingYearFilter("All");
    setStateFilter("All");
    setDegreeFilter("All");
    setCurrentPage(1);
  }, []);

  const handleSelectTicket = useCallback((ticket) => {
    setSelectedTicket(ticket);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedTicket(null);
  }, []);

  const handleToggleStatus = useCallback((ticketId) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          const nextStatus = t.status === "Closed" ? "Pending" : "Closed";
          toast.success(`Ticket ${t.uniqueId} status updated to ${nextStatus}`);
          return { ...t, status: nextStatus };
        }
        return t;
      })
    );

    setStats((prev) => {
      const target = tickets.find((t) => t.id === ticketId);
      if (!target) return prev;
      const isNowClosed = target.status === "Pending";
      return {
        ...prev,
        closed: isNowClosed ? prev.closed + 1 : Math.max(0, prev.closed - 1),
        pending: isNowClosed ? Math.max(0, prev.pending - 1) : prev.pending + 1,
      };
    });

    setSelectedTicket((prev) =>
      prev && prev.id === ticketId
        ? {
          ...prev,
          status: prev.status === "Closed" ? "Pending" : "Closed",
        }
        : prev
    );
  }, [tickets]);

  const handleExportTickets = useCallback(() => {
    const headers = [
      "S.No.",
      "Student Name",
      "Unique ID",
      "Mobile No.",
      "Email ID",
      "Availability",
      "Subject",
      "Looking For",
      "Passing Year",
      "Current State",
      "Current City",
      "Birthplace State",
      "College State",
      "Degree",
      "Status",
    ];

    const rows = filteredTickets.map((t, idx) => [
      t.sNo || idx + 1,
      t.studentName,
      t.uniqueId,
      t.mobile,
      t.email,
      t.availability,
      t.subject,
      t.lookingFor,
      t.passingYear,
      t.currentState,
      t.currentCity,
      t.birthplaceState,
      t.collegeState,
      t.degree,
      t.status,
    ]);

    exportToCsv("career_support_tickets", headers, rows);
    toast.success("Career support tickets exported successfully");
  }, [filteredTickets]);

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">


      {/* 2. Stat Cards (6 cards in 1 row) */}
      <TicketStatsCards
        stats={stats}
        activeStatus={statusFilter}
        onSelectStatus={setStatusFilter}
      />

      {/* 3. Main Student Ticket Records Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs space-y-4">
        {/* Card Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-3 border-b border-[#F1F5F9] gap-3">
          <div>
            <h2 className="text-sm font-bold text-[#0F172A]">
              Student Ticket Records
            </h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              All submitted tickets with student profile and career preferences.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]/60">
              {stats.totalTickets} Tickets
            </span>

            <button
              type="button"
              onClick={handleExportTickets}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#005DF6] hover:bg-[#004ECC] text-white text-xs font-semibold shadow-2xs transition active:scale-[0.98] cursor-pointer"
            >
              <ArrowDownToLine className="w-3.5 h-3.5 stroke-[2.2]" />
              <span>Export Tickets</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <TicketFilters
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          availabilityFilter={availabilityFilter}
          setAvailabilityFilter={setAvailabilityFilter}
          lookingForFilter={lookingForFilter}
          setLookingForFilter={setLookingForFilter}
          passingYearFilter={passingYearFilter}
          setPassingYearFilter={setPassingYearFilter}
          stateFilter={stateFilter}
          setStateFilter={setStateFilter}
          degreeFilter={degreeFilter}
          setDegreeFilter={setDegreeFilter}
          onClearFilters={handleClearFilters}
        />

        {/* Table */}
        <TicketTable
          tickets={paginatedTickets}
          totalItems={stats.totalTickets}
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(size) => {
            setRowsPerPage(size);
            setCurrentPage(1);
          }}
          onSelectTicket={handleSelectTicket}
          onExport={handleExportTickets}
        />
      </div>

      {/* 4. Ticket Details Modal */}
      <TicketDetailsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        ticket={selectedTicket}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
}

