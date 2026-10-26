import React from "react";
import { Eye, ChevronsUpDown, ChevronLeft, ChevronRight } from "lucide-react";

export default function EnrollInternshipTable({
  candidates = [],
  onView,
  sortConfig = { key: null, direction: "asc" },
  onSort,
  currentPage = 1,
  totalItems = 1248,
  rowsPerPage = 10,
  onPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const startRow = totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const endRow = Math.min(currentPage * rowsPerPage, totalItems);

  const getSortIcon = () => (
    <ChevronsUpDown size={13} className="text-[#94A3B8] shrink-0" />
  );

  const renderPaginationButtons = () => {
    const pages = [];
    const maxButtons = 5;

    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);

    if (endPage - startPage < maxButtons - 1) {
      startPage = Math.max(1, endPage - maxButtons + 1);
    }

    // Previous Button
    pages.push(
      <button
        key="prev"
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="w-8 h-8 rounded-lg border border-[#DCE3EC] bg-white text-[#475569] hover:bg-slate-50 flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-2xs"
        aria-label="Previous Page"
      >
        <ChevronLeft size={15} />
      </button>
    );

    // First page if skipped
    if (startPage > 1) {
      pages.push(
        <button
          key={1}
          type="button"
          onClick={() => onPageChange(1)}
          className="w-8 h-8 rounded-lg border border-[#DCE3EC] bg-white text-[#475569] hover:bg-slate-50 text-xs font-medium flex items-center justify-center transition-all shadow-2xs"
        >
          1
        </button>
      );
      if (startPage > 2) {
        pages.push(
          <span key="dots-start" className="px-1 text-xs text-[#94A3B8]">
            ...
          </span>
        );
      }
    }

    // Page numbers
    for (let p = startPage; p <= endPage; p++) {
      const isActive = currentPage === p;
      pages.push(
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          className={`w-8 h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-all shadow-2xs ${
            isActive
              ? "bg-[#165DF5] text-white shadow-xs"
              : "border border-[#DCE3EC] bg-white text-[#475569] hover:bg-slate-50"
          }`}
        >
          {p}
        </button>
      );
    }

    // Last page if skipped
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="dots-end" className="px-1 text-xs text-[#94A3B8]">
            ...
          </span>
        );
      }
      pages.push(
        <button
          key={totalPages}
          type="button"
          onClick={() => onPageChange(totalPages)}
          className="w-8 h-8 rounded-lg border border-[#DCE3EC] bg-white text-[#475569] hover:bg-slate-50 text-xs font-medium flex items-center justify-center transition-all shadow-2xs"
        >
          {totalPages}
        </button>
      );
    }

    // Next Button
    pages.push(
      <button
        key="next"
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="w-8 h-8 rounded-lg border border-[#DCE3EC] bg-white text-[#475569] hover:bg-slate-50 flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-2xs"
        aria-label="Next Page"
      >
        <ChevronRight size={15} />
      </button>
    );

    return pages;
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Selected":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            Selected
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]/70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
            Pending
          </span>
        );
      case "Refund":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]/70">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
            Refund
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="w-full">
      {/* TABLE SCROLLER */}
      <div className="w-full overflow-x-auto rounded-xl border border-[#E2E8F0] shadow-2xs">
        <table className="w-full text-left border-collapse min-w-[1150px]">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
              <th
                onClick={() => onSort("sNo")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>S.No.</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("name")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Name</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("uniqueId")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Unique ID</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("email")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Email ID</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("mobile")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Mobile No.</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("enrollmentDate")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Enrollment Date</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("timeCycle")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Time Cycle</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("internshipProfile")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Internship Profile</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("status")}
                className="py-3.5 px-4 text-xs font-semibold text-[#475569] cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Status</span>
                  {getSortIcon()}
                </div>
              </th>

              {/* FIXED / STICKY ACTION COLUMN */}
              <th className="py-3.5 px-4 text-xs font-semibold text-[#475569] text-center whitespace-nowrap sticky right-0 z-20 bg-[#F8FAFC] shadow-[-6px_0_12px_rgba(0,0,0,0.05)]">
                <span>Action</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E2E8F0] bg-white">
            {candidates.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-slate-400 text-sm">
                  No enrolled candidates found matching your criteria.
                </td>
              </tr>
            ) : (
              candidates.map((row, idx) => {
                const displayIndex = (currentPage - 1) * rowsPerPage + idx + 1;

                return (
                  <tr
                    key={row.uniqueId || row.id || idx}
                    className="group hover:bg-[#F8FAFC]/90 transition-colors"
                  >
                    {/* S.NO */}
                    <td className="py-3.5 px-4 text-xs text-[#64748B] whitespace-nowrap">
                      {displayIndex}
                    </td>

                    {/* NAME */}
                    <td className="py-3.5 px-4 text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                      {row.name}
                    </td>

                    {/* UNIQUE ID */}
                    <td className="py-3.5 px-4 text-xs font-medium text-[#334155] whitespace-nowrap font-mono">
                      {row.uniqueId}
                    </td>

                    {/* EMAIL */}
                    <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap">
                      {row.email}
                    </td>

                    {/* MOBILE */}
                    <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap">
                      {row.mobile}
                    </td>

                    {/* ENROLLMENT DATE */}
                    <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap">
                      {row.enrollmentDate}
                    </td>

                    {/* TIME CYCLE */}
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      {row.status === "Selected" || row.status === "Refund" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-semibold border border-slate-200/80">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          Close
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 ${
                            parseInt(row.timeCycle, 10) <= 7
                              ? "px-2.5 py-0.5 rounded-md bg-rose-50 text-rose-700 font-semibold border border-rose-200/80"
                              : parseInt(row.timeCycle, 10) <= 12
                              ? "px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-700 font-semibold border border-amber-200/70"
                              : "text-[#475569] font-medium"
                          }`}
                        >
                          {row.timeCycle}
                        </span>
                      )}
                    </td>

                    {/* INTERNSHIP PROFILE */}
                    <td className="py-3.5 px-4 text-xs font-medium text-[#334155] whitespace-nowrap">
                      {row.internshipProfile}
                    </td>

                    {/* STATUS BADGE */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {getStatusBadge(row.status)}
                    </td>

                    {/* FIXED / STICKY ACTION BUTTON */}
                    <td className="py-3 px-4 text-center whitespace-nowrap sticky right-0 z-10 bg-white group-hover:bg-[#F8FAFC] shadow-[-6px_0_12px_rgba(0,0,0,0.05)] transition-colors">
                      <button
                        type="button"
                        onClick={() => onView(row)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#BFDBFE] text-[#165DF5] bg-white hover:bg-blue-50/70 text-xs font-semibold transition-all shadow-2xs cursor-pointer"
                      >
                        <Eye size={13} className="shrink-0" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* BOTTOM PAGINATION FOOTER */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-5 px-1">
        <p className="text-xs sm:text-sm text-[#64748B]">
          Showing {startRow} - {endRow} of {totalItems} candidates
        </p>

        <div className="flex items-center gap-1.5">
          {renderPaginationButtons()}
        </div>
      </div>
    </div>
  );
}
