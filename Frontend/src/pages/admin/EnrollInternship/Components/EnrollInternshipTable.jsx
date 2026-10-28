import React from "react";
import { ChevronsUpDown } from "lucide-react";
import ViewButton from "../../../../components/admin/common/ViewButton";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

export default function EnrollInternshipTable({
  candidates = [],
  onView,
  sortConfig = { key: null, direction: "asc" },
  onSort,
  currentPage = 1,
  totalItems = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
}) {
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));

  const getSortIcon = () => (
    <ChevronsUpDown size={12} className="text-slate-400 shrink-0" />
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "Shortlisted":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-600 border border-emerald-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Shortlisted
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            Pending
          </span>
        );
      case "Rejected":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-rose-50 text-rose-600 border border-rose-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            Rejected
          </span>
        );
      case "Selected":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-blue-50 text-blue-600 border border-blue-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            Selected
          </span>
        );
      case "Refund":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-purple-50 text-purple-600 border border-purple-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            Refund
          </span>
        );
      case "In-Review":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-indigo-50 text-indigo-600 border border-indigo-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            In-Review
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200/60">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="w-full font-['Inter',sans-serif]">
      {/* TABLE SCROLLER */}
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200/80 shadow-2xs">
        <table className="w-full text-left border-collapse min-w-[1150px]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              <th
                onClick={() => onSort("sNo")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>S.No.</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("name")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Name</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("uniqueId")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Unique ID</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("email")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Email ID</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("mobile")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Mobile No.</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("enrollmentDate")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Enrollment Date</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("timeCycle")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Time Cycle</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("internshipProfile")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Internship Profile</span>
                  {getSortIcon()}
                </div>
              </th>

              <th
                onClick={() => onSort("status")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Status</span>
                  {getSortIcon()}
                </div>
              </th>

              {/* FIXED / STICKY ACTION COLUMN */}
              <th className="py-3.5 px-4 text-center whitespace-nowrap sticky right-0 z-20 bg-[#FAFBFD] shadow-[-6px_0_12px_rgba(0,0,0,0.03)]">
                <span>Action</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {candidates.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-slate-400 text-xs">
                  No enrolled candidates found matching your criteria.
                </td>
              </tr>
            ) : (
              candidates.map((row, idx) => {
                const displayIndex = (currentPage - 1) * rowsPerPage + idx + 1;

                return (
                  <tr
                    key={row.uniqueId || row.id || idx}
                    className="group hover:bg-blue-50/25 transition-colors"
                  >
                    {/* S.NO */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-500 whitespace-nowrap">
                      {displayIndex}
                    </td>

                    {/* NAME */}
                    <td className="py-3.5 px-4 text-xs font-medium text-slate-800 whitespace-nowrap">
                      {row.name}
                    </td>

                    {/* UNIQUE ID */}
                    <td className="py-3.5 px-4 text-xs font-medium text-[#005DF6] whitespace-nowrap">
                      {row.uniqueId}
                    </td>

                    {/* EMAIL */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-600 whitespace-nowrap">
                      {row.email}
                    </td>

                    {/* MOBILE */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-600 whitespace-nowrap">
                      {row.mobile}
                    </td>

                    {/* ENROLLMENT DATE */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-500 whitespace-nowrap">
                      {row.enrollmentDate}
                    </td>

                    {/* TIME CYCLE */}
                    <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                      {row.status === "Selected" || row.status === "Refund" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium border border-slate-200/80 text-[11px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          Close
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] ${
                            parseInt(row.timeCycle, 10) <= 7
                              ? "px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 font-medium border border-rose-200/80"
                              : parseInt(row.timeCycle, 10) <= 12
                              ? "px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 font-medium border border-amber-200/70"
                              : "text-slate-600 font-normal"
                          }`}
                        >
                          {row.timeCycle}
                        </span>
                      )}
                    </td>

                    {/* INTERNSHIP PROFILE */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-700 whitespace-nowrap">
                      {row.internshipProfile}
                    </td>

                    {/* STATUS BADGE */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {getStatusBadge(row.status)}
                    </td>

                    {/* FIXED / STICKY ACTION BUTTON */}
                    <td className="py-3 px-4 text-center whitespace-nowrap sticky right-0 z-10 bg-white group-hover:bg-blue-50/25 shadow-[-6px_0_12px_rgba(0,0,0,0.03)] transition-colors">
                      <ViewButton
                        onClick={() => onView(row)}
                        label="View"
                        className="mx-auto"
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* BOTTOM PAGINATION FOOTER */}
      <div className="mt-3">
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          rowsPerPage={rowsPerPage}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
        />
      </div>
    </div>
  );
}
