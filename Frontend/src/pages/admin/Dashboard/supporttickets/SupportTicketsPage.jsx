import { useMemo, useState } from "react";
import { Search, CalendarDays } from "lucide-react";

import CommonPagination from "../../../../components/admin/common/CommonPagination";
import ticketData from "../data/ticketData";

import SupportStats from "./SupportStats";
import TicketDetailsModal from "./TicketDetailsModal";

import ViewButton from "../../../../components/admin/common/ViewButton";
import BackButton from "../../../../components/admin/common/BackButton";
import StatusDropdown from "../../../../components/admin/common/StatusDropdown";
import AdminSearchBar from "../../../../components/admin/common/AdminSearchBar";

// =========================
// STATUS STYLES
// =========================

const statusStyles = {
  Pending: {
    wrapper: "border-[#FFE3C2] bg-[#FFF8EF] text-[#E76A00]",
    dot: "bg-[#FF8500]",
  },

  Resolved: {
    wrapper: "border-[#C9F1D8] bg-[#F0FFF5] text-[#008A3E]",
    dot: "bg-[#16C35B]",
  },

  Rejected: {
    wrapper: "border-[#FFD5D5] bg-[#FFF5F5] text-[#E52D2D]",
    dot: "bg-[#FF4040]",
  },

  Hold: {
    wrapper: "border-[#FFD5D5] bg-[#FFF5F5] text-[#E52D2D]",
    dot: "bg-[#FF4040]",
  },
};

// =========================
// STATUS OPTIONS
// =========================

const statusOptions = [
  {
    label: "ALL",
    value: "All",
    color: "font-semibold text-[#18253A]",
  },
  {
    label: "Pending",
    value: "Pending",
    color: "font-semibold text-[#F06418]",
  },
  {
    label: "Resolved",
    value: "Resolved",
    color: "font-semibold text-[#00A63C]",
  },
  {
    label: "Rejected",
    value: "Rejected",
    color: "font-semibold text-[#EF1B23]",
  },
  {
    label: "Hold",
    value: "Hold",
    color: "font-semibold text-[#EF1B23]",
  },
];

// =========================
// CATEGORY OPTIONS
// =========================

const categoryOptions = [
  {
    label: "ALL",
    value: "All",
    color: "font-semibold text-[#18253A]",
  },
  {
    label: "Account",
    value: "Account",
    color: "font-semibold text-[#2563EB]",
  },
  {
    label: "Payment",
    value: "Payment",
    color: "font-semibold text-[#7C3AED]",
  },
  {
    label: "Job Posting",
    value: "Job Posting",
    color: "font-semibold text-[#0891B2]",
  },
  {
    label: "Technical",
    value: "Technical",
    color: "font-semibold text-[#EA580C]",
  },
  {
    label: "Subscription",
    value: "Subscription",
    color: "font-semibold text-[#2563EB]",
  },
];

// =========================
// CATEGORY STYLES
// =========================

const categoryStyles = {
  Account:
    "bg-[#EFF6FF] text-[#2563EB] border-[#93C5FD]",

  Payment:
    "bg-[#F5F3FF] text-[#7C3AED] border-[#C4B5FD]",

  "Job Posting":
    "bg-[#ECFEFF] text-[#0891B2] border-[#67E8F9]",

  Technical:
    "bg-[#FFF7ED] text-[#EA580C] border-[#FDBA74]",

  Subscription:
    "bg-[#EFF6FF] text-[#2563EB] border-[#93C5FD]",
};

// =========================
// TABLE HEADINGS
// =========================

const tableHeadings = [
  "TICKET ID",
  "SUBJECT",
  "USER",
  "CATEGORY",
  "CREATED ON",
  "STATUS",
  "ACTIONS",
];

// =========================
// PAGE
// =========================

const SupportTicketsPage = () => {
  const [tickets, setTickets] = useState(ticketData);

  const [selectedTicket, setSelectedTicket] = useState(null);

  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("All");

  const [category, setCategory] = useState("All");

  const [dateRange, setDateRange] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const [rowsPerPage, setRowsPerPage] = useState(5);
  
const [openDropdown, setOpenDropdown] = useState(null);

  // =========================
  // FILTER
  // =========================

  const filteredTickets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tickets.filter((ticket) => {
      // Search
      const matchesSearch =
        !query ||
        ticket.id?.toLowerCase().includes(query) ||
        ticket.subject?.toLowerCase().includes(query) ||
        ticket.user?.toLowerCase().includes(query);

      // Category
      const matchesCategory =
        category === "All" ||
        ticket.category === category;

      // Status
      const matchesStatus =
        status === "All" ||
        ticket.status === status;

      // Date
      let matchesDate = true;

      if (dateRange) {
        if (ticket.createdAt) {
          const ticketDate = new Date(ticket.createdAt)
            .toISOString()
            .split("T")[0];

          matchesDate = ticketDate === dateRange;
        } else {
          matchesDate = false;
        }
      }

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesDate
      );
    });
  }, [
    tickets,
    search,
    category,
    status,
    dateRange,
  ]);

  // =========================
  // PAGINATION
  // =========================

  const totalItems = filteredTickets.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / rowsPerPage)
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const paginatedTickets = useMemo(() => {
    const startIndex =
      (safeCurrentPage - 1) * rowsPerPage;

    return filteredTickets.slice(
      startIndex,
      startIndex + rowsPerPage
    );
  }, [
    filteredTickets,
    safeCurrentPage,
    rowsPerPage,
  ]);

  // =========================
  // SEARCH
  // =========================

  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // =========================
  // STATUS FILTER
  // =========================

  const handleStatusChange = (value) => {
    setStatus(value);
    setCurrentPage(1);
  };

  // =========================
  // CATEGORY FILTER
  // =========================

  const handleCategoryChange = (value) => {
    setCategory(value);
    setCurrentPage(1);
  };

  // =========================
  // DATE FILTER
  // =========================

  const handleDateChange = (date) => {
    setDateRange(date);
    setCurrentPage(1);
  };

  // =========================
  // ROWS PER PAGE
  // =========================

  const handleRowsChange = (value) => {
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  // =========================
  // UPDATE TICKET STATUS
  // =========================

  const handleTicketStatusChange = (
    ticketId,
    newStatus
  ) => {
    setTickets((prevTickets) =>
      prevTickets.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              status: newStatus,
            }
          : ticket
      )
    );

    setSelectedTicket((prevTicket) =>
      prevTicket
        ? {
            ...prevTicket,
            status: newStatus,
          }
        : null
    );
  };

  return (
    <section className="w-full">

      {/* ================= STATS ================= */}

      <SupportStats />

      {/* ================= FILTERS ================= */}

      <div className="mt-7 flex flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-4 shadow-[0_2px_6px_rgba(16,24,40,0.05)] lg:flex-row lg:items-center">

        {/* Search */}

        <AdminSearchBar
          value={search}
          onChange={(e) => handleSearch(e.target ? e.target.value : e)}
          onClear={() => handleSearch("")}
          placeholder="Search tickets by ID, subject or user..."
          className="flex-1"
        />

        {/* ================= CATEGORY ================= */}

        <StatusDropdown
  label="Category"
  options={categoryOptions}
  value={category}
  onChange={handleCategoryChange}
  width="lg:w-[145px]"
  isOpen={openDropdown === "category"}
  onToggle={(open) =>
    setOpenDropdown(open ? "category" : null)
  }
/>

<StatusDropdown
  label="Status"
  options={statusOptions}
  value={status}
  onChange={handleStatusChange}
  width="lg:w-[135px]"
  isOpen={openDropdown === "status"}
  onToggle={(open) =>
    setOpenDropdown(open ? "status" : null)
  }
/>

        {/* ================= DATE ================= */}

        <div className="relative w-full lg:w-[175px]">
          <input
            type="date"
            value={dateRange}
            onChange={(e) =>
              handleDateChange(e.target.value)
            }
            onClick={(e) =>
              e.currentTarget.showPicker?.()
            }
            className="h-12 w-full cursor-pointer rounded-[10px] border border-[#DCE3ED] bg-white px-4 pr-10 text-[16px] text-[#475467] outline-none focus:border-[#2563EB]"
          />

          <CalendarDays
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
          />
        </div>
      </div>

      {/* ================= TABLE ================= */}

      <div className="mt-4 overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white shadow-[0_2px_6px_rgba(16,24,40,0.05)]">

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse">

            {/* Table Head */}

            <thead>
              <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
                {tableHeadings.map((heading) => (
                  <th
                    key={heading}
                    className={`px-3 py-3 text-[11px] font-medium uppercase tracking-wider text-slate-400 ${
                      heading === "ACTIONS" ? "text-center sticky right-0 bg-[#FAFBFD] z-10" : "text-left"
                    }`}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}

            <tbody>
              {paginatedTickets.length > 0 ? (
                paginatedTickets.map(
                  (ticket, index) => {
                    const statusStyle =
                      statusStyles[ticket.status];

                    const categoryStyle =
                      categoryStyles[ticket.category] ||
                      "border-gray-200 bg-gray-100 text-gray-600";

                    return (
                      <tr
                        key={`${ticket.id}-${index}`}
                        className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600"
                      >
                        {/* Ticket ID */}
                        <td className="px-3 py-2.5 font-normal text-blue-600 whitespace-nowrap">
                          {ticket.id}
                        </td>

                        {/* Subject */}
                        <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
                          {ticket.subject}
                        </td>

                        {/* User */}
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <p className="font-normal text-slate-700">
                            {ticket.user}
                          </p>
                          <p className="text-[10px] text-slate-400 font-normal">
                            {ticket.role}
                          </p>
                        </td>

                        {/* Category */}
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-normal ${categoryStyle}`}
                          >
                            {ticket.category}
                          </span>
                        </td>

                        {/* Created On */}
                        <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">
                          <p>{ticket.date}</p>
                          <p className="text-[10px] text-slate-400">{ticket.time}</p>
                        </td>

                        {/* Status */}
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          {statusStyle && (
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-normal ${statusStyle.wrapper}`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                              />
                              {ticket.status}
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                          <ViewButton
                            onClick={() =>
                              setSelectedTicket(ticket)
                            }
                            label="View"
                          />
                        </td>
                      </tr>
                    );
                  }
                )
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="py-16 text-center text-[15px] text-[#667085]"
                  >
                    No tickets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}

        <CommonPagination
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={handleRowsChange}
        />
      </div>

      {/* Back */}

      <BackButton />

      {/* Ticket Details Modal */}

      {selectedTicket && (
        <TicketDetailsModal
          ticket={selectedTicket}
          onClose={() =>
            setSelectedTicket(null)
          }
          onStatusChange={
            handleTicketStatusChange
          }
        />
      )}
    </section>
  );
};

export default SupportTicketsPage;