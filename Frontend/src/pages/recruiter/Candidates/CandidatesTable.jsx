import { useState, useRef, useEffect } from "react";
import {
  CalendarPlus,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Inbox,
  MoreVertical,
  Loader2,
} from "lucide-react";

const STATUS_DROPDOWN_OPTIONS = [
  { label: "New", value: "APPLIED", color: "text-[#4C46FF]" },
  { label: "Interview Scheduled", value: "INTERVIEW_SCHEDULED", color: "text-[#EA580C]" },
  { label: "Shortlisted", value: "SHORTLISTED", color: "text-[#059669]" },
  { label: "Under Review", value: "UNDER_REVIEW", color: "text-[#334155]" },
];

const statusStyles = {
  New: "text-[#1748E8]",
  Shortlisted: "text-[#059669]",
  "Interview Scheduled": "text-[#EA580C]",
  "Under Review": "text-[#475569]",
  Rejected: "text-[#DC2626]",
  APPLIED: "text-[#1748E8]",
  Applied: "text-[#1748E8]",
};

const statusPillStyles = {
  New: "bg-[#EFF6FF] text-[#2563EB]",
  Shortlisted: "bg-[#ECFDF5] text-[#059669]",
  "Interview Scheduled": "bg-[#FEF2F2] text-[#DC2626]",
  "Under Review": "bg-[#FFFBEB] text-[#D97706]",
  Rejected: "bg-red-50 text-red-600",
  APPLIED: "bg-[#EFF6FF] text-[#2563EB]",
  Applied: "bg-[#EFF6FF] text-[#2563EB]",
};

const CandidatesTable = ({
  candidates = [],
  loading = false,
  updatingCandidateId = null,
  pagination = null, // { page, limit, total, totalPages }
  onPageChange,
  onLimitChange,
  onViewProfile,
  onScheduleInterview,
  onUpdateStatus,
}) => {
  // Local fallback pagination state if parent doesn't provide server pagination
  const [localPage, setLocalPage] = useState(1);
  const [localLimit, setLocalLimit] = useState(10);

  // 3-dot Status menu state
  const [openStatusMenuId, setOpenStatusMenuId] = useState(null);
  const statusMenuRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (statusMenuRef.current && !statusMenuRef.current.contains(e.target)) {
        setOpenStatusMenuId(null);
      }
    };
    if (openStatusMenuId) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [openStatusMenuId]);

  const isServerPagination = Boolean(pagination);
  const currentPage = isServerPagination ? pagination.page || 1 : localPage;
  const itemsPerPage = isServerPagination ? pagination.limit || 10 : localLimit;
  const totalItems = isServerPagination
    ? pagination.total ?? candidates.length
    : candidates.length;
  const totalPages = isServerPagination
    ? pagination.totalPages || Math.ceil(totalItems / itemsPerPage) || 1
    : Math.ceil(totalItems / itemsPerPage) || 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

  // If server pagination, data is already sliced for the current page; otherwise slice locally
  const currentCandidates = isServerPagination
    ? candidates
    : candidates.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      if (isServerPagination) {
        onPageChange?.(page);
      } else {
        setLocalPage(page);
      }
    }
  };

  const handleLimitChange = (newLimit) => {
    if (isServerPagination) {
      onLimitChange?.(newLimit);
    } else {
      setLocalLimit(newLimit);
      setLocalPage(1);
    }
  };

  const getCandidateAction = (candidate) => {
    if (candidate.action) return candidate.action;
    if (candidate.status === "Shortlisted") return "Schedule Interview";
    return "View Profile";
  };

  const handleActionClick = (candidate) => {
    const action = getCandidateAction(candidate);
    if (action === "Schedule Interview") {
      onScheduleInterview?.(candidate);
    } else {
      onViewProfile?.(candidate);
    }
  };

  const renderActionIcon = (action) =>
    action === "Schedule Interview" ? (
      <CalendarPlus className="size-3.5 shrink-0" />
    ) : (
      <ExternalLink className="size-3.5 shrink-0" />
    );

  const renderPaginationControls = () => {
    const pageNumbers = [];
    const maxVisiblePages = Math.min(4, totalPages);

    for (let i = 1; i <= maxVisiblePages; i++) {
      pageNumbers.push(i);
    }

    return (
      <>
        {/* Left Arrow */}
        <button
          type="button"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="flex size-8 shrink-0 items-center justify-center rounded-md text-[#94A3B8] transition-colors hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {pageNumbers.map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              disabled={loading}
              className={`size-8 shrink-0 rounded-md text-sm font-medium transition-colors ${
                currentPage === page
                  ? "bg-[#2563EB] text-white"
                  : "border border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50"
              }`}
            >
              {page}
            </button>
          ))}

          {totalPages > 5 && <span className="px-1 text-[#64748B]">...</span>}

          {totalPages > 4 && (
            <button
              type="button"
              onClick={() => handlePageChange(totalPages)}
              disabled={loading}
              className={`size-8 shrink-0 rounded-md border text-sm font-medium transition-colors ${
                currentPage === totalPages
                  ? "bg-[#2563EB] text-white border-[#2563EB]"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50"
              }`}
            >
              {totalPages}
            </button>
          )}
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
          className="flex size-8 shrink-0 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent"
        >
          <ChevronRight className="size-4" />
        </button>
      </>
    );
  };

  const renderMobileContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 rounded-xl border border-[#E2E8F0] bg-white p-4 animate-pulse space-y-3"
            >
              <div className="h-4 bg-slate-100 rounded w-1/2" />
              <div className="h-3 bg-slate-100 rounded w-1/3" />
              <div className="h-7 bg-slate-100 rounded w-full" />
            </div>
          ))}
        </div>
      );
    }

    if (currentCandidates.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-8 text-center">
          <Inbox className="size-8 text-slate-300 mb-2" />
          <p className="text-sm font-semibold text-slate-700">No candidates found</p>
          <p className="text-xs text-slate-400 mt-0.5">Try adjusting your filters or search query</p>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-3">
        {currentCandidates.map((candidate, idx) => {
          const actionText = getCandidateAction(candidate);
          return (
            <div
              key={candidate.id || candidate._id || idx}
              className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-4"
            >
              <div className="flex gap-3">
                <span className="shrink-0 pt-0.5 text-xs font-medium text-[#94A3B8]">
                  {String(startIndex + idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-base font-bold text-[#0F172A] truncate">
                      {candidate.name}
                    </p>
                    {candidate.type && (
                      <span
                        className={`inline-flex shrink-0 items-center rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          candidate.type === "Internship"
                            ? "bg-purple-50 text-purple-700 border border-purple-200/80"
                            : "bg-blue-50 text-blue-700 border border-blue-200/80"
                        }`}
                      >
                        {candidate.type}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-[#475569] truncate">
                    {candidate.role}
                  </p>
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    Applied: {candidate.appliedDate}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-1 pl-[26px]">
                <div className="relative inline-flex items-center gap-1.5">
                  <span
                    className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-2 py-0.5 text-[10px] font-semibold leading-tight ${
                      statusPillStyles[candidate.status] ||
                      "bg-[#F1F5F9] text-[#475569]"
                    }`}
                  >
                    {candidate.status}
                  </span>
                  <button
                    type="button"
                    title="Change status"
                    onClick={(e) => {
                      e.stopPropagation();
                      const id = candidate.applicationId || candidate.id || candidate._id;
                      setOpenStatusMenuId(openStatusMenuId === id ? null : id);
                    }}
                    className="flex size-5 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
                  >
                    <MoreVertical className="size-3" />
                  </button>

                  {openStatusMenuId === (candidate.applicationId || candidate.id || candidate._id) && (
                    <div
                      ref={statusMenuRef}
                      className="absolute left-0 top-[calc(100%+4px)] z-50 min-w-[160px] rounded-xl border border-[#E2E8F0] bg-white py-1.5 shadow-xl animate-in fade-in zoom-in-95 duration-150"
                    >
                      {STATUS_DROPDOWN_OPTIONS.map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setOpenStatusMenuId(null);
                            onUpdateStatus?.(candidate, opt.value, opt.label);
                          }}
                          className={`flex w-full items-center px-4 py-2 text-left text-xs font-semibold transition-colors hover:bg-slate-50 cursor-pointer ${opt.color}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleActionClick(candidate)}
                  className="inline-flex w-[150px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#003996] to-[#005DF6] px-2 py-2 text-xs font-semibold text-white transition hover:from-[#003580] hover:to-[#0054DD]"
                >
                  {renderActionIcon(actionText)}
                  {actionText}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderTableBody = () => {
    if (loading) {
      return [1, 2, 3, 4, 5].map((i) => (
        <tr
          key={i}
          className="h-[62px] border-b border-[#F1F5F9] animate-pulse"
        >
          <td className="px-6">
            <div className="h-4 w-6 bg-slate-100 rounded" />
          </td>
          <td className="px-6">
            <div className="h-4 w-36 bg-slate-100 rounded mb-1" />
            <div className="h-3 w-24 bg-slate-50 rounded" />
          </td>
          <td className="px-6">
            <div className="h-6 w-20 bg-slate-100 rounded-md" />
          </td>
          <td className="px-6">
            <div className="h-4 w-20 bg-slate-100 rounded" />
          </td>
          <td className="px-6 text-left">
            <div className="h-4 w-24 bg-slate-100 rounded" />
          </td>
          <td className="px-6 text-right">
            <div className="h-8 w-28 bg-slate-100 rounded ml-auto" />
          </td>
        </tr>
      ));
    }

    if (currentCandidates.length === 0) {
      return (
        <tr>
          <td colSpan={6} className="py-12 text-center">
            <div className="flex flex-col items-center justify-center">
              <Inbox className="size-9 text-slate-300 mb-2" />
              <p className="text-sm font-semibold text-slate-700">
                No candidate applications found
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Try adjusting your filters or search keywords
              </p>
            </div>
          </td>
        </tr>
      );
    }

    return currentCandidates.map((candidate, idx) => {
      const actionText = getCandidateAction(candidate);
      return (
        <tr
          key={candidate.id || candidate._id || idx}
          className="h-[62px] border-b border-[#F1F5F9] hover:bg-slate-50/50 transition-colors last:border-b-0"
        >
          {/* S.NO */}
          <td className="px-6 text-sm text-[#64748B]">
            {String(startIndex + idx + 1).padStart(2, "0")}
          </td>

          {/* CANDIDATE NAME */}
          <td className="px-6">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0F172A] truncate">
                {candidate.name}
              </p>
              <p className="text-xs text-[#64748B] truncate mt-0.5">
                {candidate.role}
              </p>
            </div>
          </td>

          {/* OPPORTUNITY TYPE (INTERNSHIP OR JOB) */}
          <td className="px-6">
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold uppercase tracking-wider ${
                candidate.type === "Internship"
                  ? "bg-purple-50 text-purple-700 border border-purple-200/80"
                  : "bg-blue-50 text-blue-700 border border-blue-200/80"
              }`}
            >
              {candidate.type || "Job"}
            </span>
          </td>

          {/* APPLIED DATE */}
          <td className="px-6 text-sm text-[#64748B]">
            {candidate.appliedDate}
          </td>

          {/* STATUS */}
          <td className="px-6 text-left">
            <div className="relative flex w-[175px] items-center justify-between">
              {updatingCandidateId === (candidate.applicationId || candidate.id || candidate._id) ? (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2563EB]">
                  <Loader2 className="size-3 animate-spin" /> Updating...
                </span>
              ) : (
                <>
                  <span
                    className={`text-xs font-medium whitespace-nowrap ${
                      statusStyles[candidate.status] || "text-[#475569]"
                    }`}
                  >
                    {candidate.status}
                  </span>
                  <button
                    type="button"
                    title="Change status"
                    onClick={(e) => {
                      e.stopPropagation();
                      const id = candidate.applicationId || candidate.id || candidate._id;
                      setOpenStatusMenuId(openStatusMenuId === id ? null : id);
                    }}
                    className="flex size-6 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
                  >
                    <MoreVertical className="size-3.5" />
                  </button>

                  {openStatusMenuId === (candidate.applicationId || candidate.id || candidate._id) && (
                    <div
                      ref={statusMenuRef}
                      className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-[170px] rounded-xl border border-[#E2E8F0] bg-white py-1.5 shadow-[0_10px_25px_rgba(15,23,42,0.14)] animate-in fade-in zoom-in-95 duration-150"
                    >
                      {STATUS_DROPDOWN_OPTIONS.map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setOpenStatusMenuId(null);
                            onUpdateStatus?.(candidate, opt.value, opt.label);
                          }}
                          className={`flex w-full items-center px-4 py-2 text-left text-xs font-semibold transition-colors hover:bg-[#F8FAFC] cursor-pointer ${opt.color}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </td>

          {/* ACTION */}
          <td className="px-6 text-right">
            <button
              type="button"
              onClick={() => handleActionClick(candidate)}
              className="inline-flex min-w-[10.5rem] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#003996] to-[#005DF6] px-4 py-2.5 text-xs font-semibold text-white transition hover:from-[#003580] hover:to-[#0054DD]"
            >
              {renderActionIcon(actionText)}
              {actionText}
            </button>
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="w-full min-w-0">
      {/* ============ MOBILE (below md) ============ */}
      <div className="md:hidden">
        <p className="mb-2 text-xs text-[#64748B]">
          Showing {totalItems > 0 ? startIndex + 1 : 0} to {endIndex} of{" "}
          {totalItems} candidates
        </p>

        {renderMobileContent()}

        {/* Mobile Pagination */}
        {totalItems > 0 && (
          <div className="mt-4 flex items-center justify-center gap-1">
            {renderPaginationControls()}
          </div>
        )}
      </div>

      {/* ============ DESKTOP (md and up) ============ */}
      <div className="hidden w-full min-w-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white md:block">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[50rem] border-collapse">
            <thead>
              <tr className="h-[52px] border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <th className="px-6 text-left text-xs font-semibold uppercase text-[#64748B]">
                  S.NO.
                </th>
                <th className="px-6 text-left text-xs font-semibold uppercase text-[#64748B]">
                  CANDIDATE NAME
                </th>
                <th className="px-6 text-left text-xs font-semibold uppercase text-[#64748B]">
                  TYPE
                </th>
                <th className="px-6 text-left text-xs font-semibold uppercase text-[#64748B]">
                  APPLIED DATE
                </th>
                <th className="px-6 text-left text-xs font-semibold uppercase text-[#64748B] w-[200px]">
                  STATUS
                </th>
                <th className="px-6 pr-8 text-right text-xs font-semibold uppercase text-[#64748B]">
                  ACTIONS
                </th>
              </tr>
            </thead>
            <tbody>
              {renderTableBody()}
            </tbody>
          </table>
        </div>

        {/* Desktop Pagination */}
        <div className="flex flex-col gap-3 px-4 py-4 text-sm text-[#64748B] sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span className="whitespace-nowrap text-xs sm:text-sm">
            Showing {totalItems > 0 ? startIndex + 1 : 0} to {endIndex} of{" "}
            {totalItems} candidates
          </span>

          <div className="flex w-full items-center justify-between gap-1 overflow-x-auto sm:w-auto sm:justify-end sm:gap-2">
            {renderPaginationControls()}

            <span className="ml-2 hidden whitespace-nowrap text-xs sm:inline">
              Rows per page
            </span>
            <select
              value={itemsPerPage}
              disabled={loading}
              onChange={(e) => handleLimitChange(Number(e.target.value))}
              className="hidden h-8 shrink-0 rounded-md border border-[#E2E8F0] bg-white px-2 text-xs outline-none sm:block cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={30}>30</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidatesTable;