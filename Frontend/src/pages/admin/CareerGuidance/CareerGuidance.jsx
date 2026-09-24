"use client";

import React, { useState, useMemo, useCallback } from "react";
import {Users,CheckCircle2,Hourglass,CalendarDays,Search,ChevronDown,ChevronLeft,ChevronRight,Download,} from "lucide-react";

import SessionDetails from "./SessionDetails";
import { sessions as initialSessions } from "./sessionsData";
import StatCard from "./StatCard";

const STATUS_STYLES = {
  COMPLETED: {
    label: "Completed",
    badge: "bg-[#DCFCE7] text-[#15803D]",
  },
  PENDING: {
    label: "Pending",
    badge: "bg-[#FFF7ED] text-[#F97316]",
  },
  "ON HOLD": {
    label: "On Hold",
    badge: "bg-[#F3E8FF] text-[#9333EA]",
  },
};

const STATUS_LABELS = {
  "All Status": "Status",
  COMPLETED: "Completed",
  PENDING: "Pending",
  "ON HOLD": "On Hold",
};

const FILTER_OPTIONS = [
  {
    value: "All Status",
    label: "Status",
    color: "text-[#111827]",
    hover: "hover:bg-[#F8FAFC]",
  },
  {
    value: "PENDING",
    label: "Pending",
    color: "text-[#F97316]",
    hover: "hover:bg-[#FFF7ED]",
  },
  {
    value: "COMPLETED",
    label: "Completed",
    color: "text-[#00A878]",
    hover: "hover:bg-[#F0FDF4]",
  },
  {
    value: "ON HOLD",
    label: "On Hold",
    color: "text-[#EF4444]",
    hover: "hover:bg-[#FEF2F2]",
  },
];

const STAT_CARDS = [
  {
    label: "Total Sessions",
    icon: Users,
    valueKey: "total",
    iconBg: "bg-[#EFF6FF]",
    iconColor: "text-[#1677FF]",
  },
  {
    label: "Completed Sessions",
    icon: CheckCircle2,
    valueKey: "completed",
    iconBg: "bg-[#F0FDF4]",
    iconColor: "text-[#16A34A]",
  },
  {
    label: "Pending Sessions",
    icon: Hourglass,
    valueKey: "pending",
    iconBg: "bg-[#FFF7ED]",
    iconColor: "text-[#F59E0B]",
  },
  {
    label: "On Hold Sessions",
    icon: CalendarDays,
    valueKey: "onHold",
    iconBg: "bg-[#FAF5FF]",
    iconColor: "text-[#A855F7]",
  },
];

const TABLE_HEADERS = [
  { label: "S.No", align: "left" },
  { label: "Name", align: "left" },
  { label: "Email", align: "left" },
  { label: "Mobile No.", align: "left" },
  { label: "Booking Date", align: "left" },
  { label: "Scheduled Time", align: "left" },
  { label: "Status", align: "left" },
  { label: "Calling Date", align: "center" },
  { label: "Actions", align: "center" },
];

const ROWS_PER_PAGE = 10;

const getStatusStyle = (status) =>
  STATUS_STYLES[status] || {
    label: status,
    badge: "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]",
  };


const PaginationButton = ({
  icon: Icon,
  disabled,
  onClick,
}) => (
  <button
    type="button"
    disabled={disabled}
    onClick={onClick}
    className="flex h-[34px] w-[34px] items-center justify-center rounded-[7px] border border-[#DCE3EC] bg-white text-[#64748B] transition hover:bg-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40"
  >
    <Icon size={16} />
  </button>
);

const StatusFilterDropdown = ({
  value,
  open,
  onToggle,
  onSelect,
}) => (
  <div className="relative">
    <button
      type="button"
      onClick={onToggle}
      className="flex h-[42px] w-[110px] items-center justify-between rounded-[8px] border border-[#DCE3EC] bg-white px-4 text-[13px] font-medium text-[#475569] shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
    >
      <span>{STATUS_LABELS[value] || "Status"}</span>

      <ChevronDown
        size={15}
        className={`text-[#64748B] transition-transform ${
          open ? "rotate-180" : ""
        }`}
      />
    </button>

    {open && (
      <div className="absolute left-0 top-[48px] z-50 w-[200px] overflow-hidden rounded-[14px] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.14)]">
        {FILTER_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className={`flex h-[48px] w-full items-center px-5 text-left text-[16px] font-medium transition ${option.color} ${option.hover}`}
          >
            {option.label}
          </button>
        ))}
      </div>
    )}
  </div>
);

const TableHeaderRow = () => (
  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
    {TABLE_HEADERS.map((header) => (
      <th
        key={header.label}
        className={`px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wide text-[#64748B] ${
          header.align === "center"
            ? "text-center"
            : "text-left"
        }`}
      >
        {header.label}
      </th>
    ))}
  </tr>
);

const SessionRow = ({
  session,
  index,
  onView,
}) => {
  const statusStyle = getStatusStyle(session.status);
  const hasCallingDate = session.callingDate !== "-";

  return (
    <tr className="border-b border-[#E2E8F0] last:border-b-0 hover:bg-[#FAFBFC]">
      <td className="px-5 py-3.5 text-[12px] font-medium text-[#64748B]">
        {String(index + 1).padStart(2, "0")}
      </td>

      <td className="px-5 py-3.5 text-[12px] font-bold text-[#111827]">
        {session.name}
      </td>

      <td className="px-5 py-3.5 text-[12px] text-[#64748B]">
        {session.email}
      </td>

      <td className="px-5 py-3.5 text-[12px] text-[#475569]">
        {session.mobile}
      </td>

      <td className="px-5 py-3.5 text-[12px] text-[#475569]">
        {session.bookingDate}
      </td>

      <td className="px-5 py-3.5 text-[12px] text-[#475569]">
        {session.scheduledTime}
      </td>

      <td className="px-5 py-3.5">
        <span
          className={`inline-flex rounded-[6px]  px-[9px] py-[4px] text-[10px] font-semibold uppercase ${statusStyle.badge}`}
        >
          {statusStyle.label}
        </span>
      </td>

      <td className="px-5 py-3.5 text-center">
        {hasCallingDate ? (
          <div className="leading-[16px]">
            <div className="text-[11px] text-[#64748B]">
              {session.callingDate}
            </div>

            <div className="text-[10px] text-[#94A3B8]">
              {session.callingTime}
            </div>
          </div>
        ) : (
          <span className="text-[11px] text-[#94A3B8]">
            -
          </span>
        )}
      </td>

      <td className="px-5 py-3.5 text-center">
        <button
          type="button"
          onClick={() => onView(session)}
          className="mx-auto flex h-[24px] w-[68px] cursor-pointer items-center justify-center rounded-[6px] text-[11px] font-semibold text-white shadow-sm transition-opacity duration-200 hover:opacity-90"
          style={{
            background:
              "linear-gradient(90deg, rgb(26, 86, 219) 0%, rgb(14, 46, 117) 100%)",
          }}
        >
          View
        </button>
      </td>
    </tr>
  );
};

const EmptyState = () => (
  <tr>
    <td
      colSpan={TABLE_HEADERS.length}
      className="px-5 py-14 text-center"
    >
      <p className="text-[14px] font-medium text-[#475569]">
        No sessions found
      </p>

      <p className="mt-1 text-[12px] text-[#94A3B8]">
        Try changing your search or filter.
      </p>
    </td>
  </tr>
);

const escapeCsvValue = (value) =>
  `"${String(value).replaceAll('"', '""')}"`;

const exportSessionsToCsv = (rows) => {
  const headers = [
    "S.No",
    "Name",
    "Email",
    "Mobile No.",
    "Booking Date",
    "Scheduled Time",
    "Calling Date",
    "Calling Time",
    "Status",
  ];

  const csvRows = rows.map((session, index) => [
    index + 1,
    session.name,
    session.email,
    session.mobile,
    session.bookingDate,
    session.scheduledTime,
    session.callingDate,
    session.callingTime,
    getStatusStyle(session.status).label,
  ]);

  const csvContent = [headers, ...csvRows]
    .map((row) =>
      row.map(escapeCsvValue).join(",")
    )
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "career-guidance-sessions.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};

const CareerGuidance = () => {
  const [sessionData, setSessionData] =
    useState(initialSessions);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All Status");
  const [statusOpen, setStatusOpen] = useState(false);
const [selectedSession, setSelectedSession] =useState(null);
const [currentPage, setCurrentPage] = useState(1);
const [dateRangeOpen, setDateRangeOpen] = useState(false);
const [startDate, setStartDate] = useState("");
const [endDate, setEndDate] = useState("");
  const sessionStats = useMemo(() => {
    const stats = {
      total: sessionData.length,
      completed: 0,
      pending: 0,
      onHold: 0,
    };

    sessionData.forEach((session) => {
      if (session.status === "COMPLETED") {
        stats.completed += 1;
      } else if (session.status === "PENDING") {
        stats.pending += 1;
      } else if (session.status === "ON HOLD") {
        stats.onHold += 1;
      }
    });

    return stats;
  }, [sessionData]);

  const filteredSessions = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return sessionData.filter((session) => {
      const searchableValues = [
        session.name,
        session.email,
        session.mobile,
        session.bookingDate,
        session.scheduledTime,
        session.callingDate,
        session.callingTime,
      ];

      const matchesSearch = searchableValues.some(
        (value) =>
          String(value)
            .toLowerCase()
            .includes(searchValue)
      );
const matchesStatus =
  statusFilter === "All Status" ||
  session.status === statusFilter;

const sessionDate = new Date(session.bookingDate);

const matchesStartDate =
  !startDate || sessionDate >= new Date(startDate);

const matchesEndDate =
  !endDate ||
  sessionDate <= new Date(`${endDate}T23:59:59`);

return (
  matchesSearch &&
  matchesStatus &&
  matchesStartDate &&
  matchesEndDate
);
    });
  }, [sessionData, search, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredSessions.length / ROWS_PER_PAGE
    )
  );

  const safeCurrentPage = Math.min(
    currentPage,
    totalPages
  );

  const startIndex =
    (safeCurrentPage - 1) * ROWS_PER_PAGE;

  const paginatedSessions = filteredSessions.slice(
    startIndex,
    startIndex + ROWS_PER_PAGE
  );

  const handleSearch = useCallback((value) => {
    setSearch(value);
    setCurrentPage(1);
  }, []);

  const handleStatusFilter = useCallback((value) => {
    setStatusFilter(value);
    setStatusOpen(false);
    setCurrentPage(1);
  }, []);

  const handleStatusChange = useCallback(
    (newStatus) => {
      if (!selectedSession) {
        return;
      }

      const updatedSession = {
        ...selectedSession,
        status: newStatus,
      };

      setSessionData((current) =>
        current.map((session) =>
          session.id === selectedSession.id
            ? updatedSession
            : session
        )
      );

      setSelectedSession(updatedSession);
    },
    [selectedSession]
  );

  const handleExport = useCallback(() => {
    exportSessionsToCsv(filteredSessions);
  }, [filteredSessions]);

  return (
    <div className="min-h-screen w-full p-6">
      <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map((card) => (
          <StatCard
            key={card.valueKey}
            label={card.label}
            icon={card.icon}
            value={
              card.valueKey === "onHold"
                ? String(
                    sessionStats[card.valueKey]
                  ).padStart(2, "0")
                : sessionStats[card.valueKey]
            }
            iconBg={card.iconBg}
            iconColor={card.iconColor}
          />
        ))}
      </div>

      <div className="overflow-hidden rounded-[10px] border border-[#E2E8F0] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#E2E8F0] p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-[360px]">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <input
              type="text"
              value={search}
              onChange={(event) =>
                handleSearch(event.target.value)
              }
              placeholder="Search by name, email, or mobile no."
              className="h-[42px] w-full rounded-[8px] border border-[#DCE3EC] bg-white pl-10 pr-3 text-[13px] text-[#111827] outline-none placeholder:text-[#94A3B8] focus:border-[#123E91]"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <StatusFilterDropdown
              value={statusFilter}
              open={statusOpen}
              onToggle={() =>
                setStatusOpen((previous) => !previous)
              }
              onSelect={handleStatusFilter}
            />

           <div className="relative">
  <button
    type="button"
    onClick={() =>
      setDateRangeOpen((previous) => !previous)
    }
    className="flex h-[42px] items-center gap-2 rounded-[8px] border border-[#DCE3EC] bg-white px-4 text-[12px] font-medium text-[#475569] transition hover:bg-[#F8FAFC]"
  >
    <span>Date Range</span>

    <CalendarDays
      size={15}
      strokeWidth={1.7}
      className="text-[#64748B]"
    />
  </button>

  {dateRangeOpen && (
    <div className="absolute right-0 top-[48px] z-50 w-[280px] rounded-[12px] border border-[#E2E8F0] bg-white p-4 shadow-[0_6px_18px_rgba(0,0,0,0.14)]">
      <p className="mb-3 text-[13px] font-semibold text-[#111827]">
        Date Range
      </p>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-[11px] font-medium text-[#64748B]">
            From
          </label>

          <input
            type="date"
            value={startDate}
            onChange={(event) => {
              setStartDate(event.target.value);
              setCurrentPage(1);
            }}
            className="h-[38px] w-full rounded-[7px] border border-[#DCE3EC] px-3 text-[12px] text-[#475569] outline-none focus:border-[#123E91]"
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-medium text-[#64748B]">
            To
          </label>

          <input
            type="date"
            value={endDate}
            min={startDate}
            onChange={(event) => {
              setEndDate(event.target.value);
              setCurrentPage(1);
            }}
            className="h-[38px] w-full rounded-[7px] border border-[#DCE3EC] px-3 text-[12px] text-[#475569] outline-none focus:border-[#123E91]"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            setStartDate("");
            setEndDate("");
            setCurrentPage(1);
            setDateRangeOpen(false);
          }}
          className="w-full rounded-[7px] border border-[#DCE3EC] py-2 text-[12px] font-medium text-[#64748B] transition hover:bg-[#F8FAFC]"
        >
          Clear
        </button>
      </div>
    </div>
  )}
</div>

            <button
              type="button"
              onClick={handleExport}
              className="flex h-[42px] items-center gap-2 rounded-[8px] border border-[#DCE3EC] bg-white px-4 text-[12px] font-medium text-[#2563EB] transition hover:bg-[#F8FAFC]"
            >
              <Download
                size={15}
                strokeWidth={1.8}
              />

              Export
            </button>
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1350px] border-collapse">
            <thead>
              <TableHeaderRow />
            </thead>

            <tbody>
              {paginatedSessions.length > 0 ? (
                paginatedSessions.map(
                  (session, index) => (
                    <SessionRow
                      key={session.id}
                      session={session}
                      index={startIndex + index}
                      onView={setSelectedSession}
                    />
                  )
                )
              ) : (
                <EmptyState />
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#E2E8F0] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-[#64748B]">
            Showing{" "}
            <span className="font-medium text-[#111827]">
              {filteredSessions.length === 0
                ? 0
                : startIndex + 1}
            </span>{" "}
            to{" "}
            <span className="font-medium text-[#111827]">
              {Math.min(
                startIndex + ROWS_PER_PAGE,
                filteredSessions.length
              )}
            </span>{" "}
            of{" "}
            <span className="font-medium text-[#111827]">
              {filteredSessions.length}
            </span>{" "}
            sessions.
          </p>

          <div className="flex items-center gap-1.5">
            <PaginationButton
              icon={ChevronLeft}
              disabled={safeCurrentPage === 1}
              onClick={() =>
                setCurrentPage((page) =>
                  Math.max(1, page - 1)
                )
              }
            />

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1
            ).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`flex h-[34px] min-w-[34px] items-center justify-center rounded-[7px] border px-2 text-[12px] font-medium transition ${
                  safeCurrentPage === page
                    ? "border-[#2563EB] bg-[#2563EB] text-white"
                    : "border-[#DCE3EC] bg-white text-[#64748B] hover:bg-[#F8FAFC]"
                }`}
              >
                {page}
              </button>
            ))}

            <PaginationButton
              icon={ChevronRight}
              disabled={
                safeCurrentPage === totalPages
              }
              onClick={() =>
                setCurrentPage((page) =>
                  Math.min(totalPages, page + 1)
                )
              }
            />

            <div className="ml-5 flex items-center gap-2">
              <span className="text-[12px] text-[#64748B]">
                Rows per page:
              </span>

              <div className="relative">
                <select
                  value={ROWS_PER_PAGE}
                  disabled
                  className="h-[34px] appearance-none rounded-[7px] border border-[#DCE3EC] bg-white pl-3 pr-8 text-[12px] text-[#475569] outline-none"
                >
                  <option>10</option>
                </select>

                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedSession && (
        <SessionDetails
          session={selectedSession}
          onClose={() => setSelectedSession(null)}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
};

export default CareerGuidance;