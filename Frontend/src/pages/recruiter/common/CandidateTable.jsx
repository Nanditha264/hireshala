import React, { useState, useEffect } from "react";
import { Inbox } from "lucide-react";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import { TypeBadge, ExperienceBadge, StatusBadge } from "./CandidateBadges";

/**
 * Memoized row component for optimal re-rendering performance
 */
const CandidateTableRow = React.memo(({
  candidate,
  index,
  startIndex,
  dateKey,
  showStatus,
  onViewProfile,
  renderActions,
}) => {
  const rowId = candidate.id || candidate.applicationId || candidate._id || index;
  const skillsList = (candidate.skills || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const displayDate = candidate[dateKey] || candidate.shortlistedOn || candidate.selectedOn || candidate.appliedOn || candidate.createdAt || "—";

  return (
    <tr className="hover:bg-slate-50/60 transition-colors">
      {/* S.NO. */}
      <td className="px-4 py-2.5 text-xs font-medium text-slate-400 whitespace-nowrap">
        {String(startIndex + index + 1).padStart(2, "0")}
      </td>

      {/* CANDIDATE DETAILS */}
      <td className="px-4 py-2.5">
        <div className="min-w-0">
          <p
            onClick={() => onViewProfile?.(candidate)}
            className="text-xs font-medium text-slate-900 hover:text-blue-600 transition-colors cursor-pointer truncate"
          >
            {candidate.name}
          </p>
          <p className="text-[11px] text-slate-400 truncate mt-0.5">
            {candidate.email}
          </p>
        </div>
      </td>

      {/* POSITION */}
      <td className="px-4 py-2.5 whitespace-nowrap">
        <p className="text-xs font-medium text-slate-900">
          {candidate.role || "Software Developer"}
        </p>
        <p className="text-[11px] text-slate-400 font-normal mt-0.5">
          {candidate.department || "Engineering"}
        </p>
      </td>

      {/* TYPE */}
      <td className="px-4 py-2.5 whitespace-nowrap">
        <TypeBadge type={candidate.type} />
      </td>

      {/* MOBILE NO. */}
      <td className="px-4 py-2.5 whitespace-nowrap">
        <p className="text-xs font-medium text-slate-700">
          {candidate.phone || candidate.mobile || "—"}
        </p>
      </td>

      {/* EXPERIENCE */}
      <td className="px-4 py-2.5 whitespace-nowrap">
        <ExperienceBadge experience={candidate.experience} />
      </td>

      {/* SKILLS */}
      <td className="px-4 py-2.5">
        <span
          className="text-xs text-slate-600 font-normal leading-relaxed max-w-[240px] block truncate"
          title={skillsList.length > 0 ? skillsList.join(", ") : candidate.skills}
        >
          {skillsList.length > 0 ? skillsList.join(", ") : (candidate.skills || "—")}
        </span>
      </td>

      {/* SALARY / STIPEND */}
      <td className="px-4 py-2.5 whitespace-nowrap">
        <p className="text-xs font-medium text-slate-900">
          {candidate.salary || "—"}
        </p>
        <p className="text-[11px] font-normal text-slate-400 mt-0.5">
          {candidate.salarySubtext || (candidate.type === "Internship" ? "Stipend / Month" : "Salary")}
        </p>
      </td>

      {/* DATE */}
      <td className="px-4 py-2.5 text-xs font-medium text-slate-500 whitespace-nowrap">
        {displayDate}
      </td>

      {/* STATUS (Optional) */}
      {showStatus && (
        <td className="px-4 py-2.5 whitespace-nowrap">
          <StatusBadge status={candidate.joiningStatus || candidate.status || "Selected"} />
        </td>
      )}

      {/* ACTIONS */}
      <td className="px-4 py-2.5 text-center whitespace-nowrap">
        {renderActions ? (
          renderActions(candidate)
        ) : (
          <button
            type="button"
            onClick={() => onViewProfile?.(candidate)}
            className="h-7 px-2 text-xs font-medium text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 rounded-md transition-colors border border-slate-200 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>View</span>
          </button>
        )}
      </td>
    </tr>
  );
});

CandidateTableRow.displayName = "CandidateTableRow";

/**
 * Reusable Candidate Table for recruiter portal (Applications, Shortlisted, Selected)
 */
const CandidateTable = ({
  title = "Candidates",
  candidates = [],
  loading = false,
  emptyMessage = "No candidates found",
  emptySubtext = "Try adjusting your filters or search query",
  dateLabel = "DATE",
  dateKey = "date",
  showStatus = false,
  onViewProfile,
  renderActions,
  defaultRowsPerPage = 10,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(defaultRowsPerPage);

  const totalItems = candidates.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));

  // Reset to page 1 if totalPages reduces below currentPage
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentCandidates = candidates.slice(startIndex, startIndex + rowsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRowsPerPageChange = (newLimit) => {
    setRowsPerPage(newLimit);
    setCurrentPage(1);
  };

  const columnCount = 10 + (showStatus ? 1 : 0);

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* Table Card Header */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-5 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-2">
          <h2 className="text-sm sm:text-base font-medium text-slate-900">
            {title}
          </h2>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70">
            {totalItems} Candidates
          </span>
        </div>
      </div>

      {/* Table Container */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-500 text-[11px] font-medium uppercase tracking-wider h-9">
              <th className="px-4 py-2">S.NO.</th>
              <th className="px-4 py-2">CANDIDATE</th>
              <th className="px-4 py-2">POSITION</th>
              <th className="px-4 py-2">TYPE</th>
              <th className="px-4 py-2">MOBILE NO.</th>
              <th className="px-4 py-2">EXPERIENCE</th>
              <th className="px-4 py-2">SKILLS</th>
              <th className="px-4 py-2">SALARY / STIPEND</th>
              <th className="px-4 py-2">{dateLabel}</th>
              {showStatus && <th className="px-4 py-2">STATUS</th>}
              <th className="px-4 py-2 text-center">ACTION</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading ? (
              [1, 2, 3].map((i) => (
                <tr key={i} className="h-12 animate-pulse">
                  <td colSpan={columnCount} className="px-4 py-2.5">
                    <div className="h-4 bg-slate-100 rounded w-full" />
                  </td>
                </tr>
              ))
            ) : currentCandidates.length === 0 ? (
              <tr>
                <td colSpan={columnCount} className="py-10 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-400 mb-2 shadow-2xs">
                      <Inbox className="size-5" />
                    </div>
                    <p className="text-xs font-medium text-slate-700">
                      {emptyMessage}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {emptySubtext}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              currentCandidates.map((candidate, idx) => (
                <CandidateTableRow
                  key={candidate.id || candidate.applicationId || candidate._id || idx}
                  candidate={candidate}
                  index={idx}
                  startIndex={startIndex}
                  dateKey={dateKey}
                  showStatus={showStatus}
                  onViewProfile={onViewProfile}
                  renderActions={renderActions}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer / Common Pagination */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
      />
    </div>
  );
};

export default React.memo(CandidateTable);
