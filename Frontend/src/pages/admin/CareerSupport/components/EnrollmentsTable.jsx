import React from "react";
import { ChevronsUpDown } from "lucide-react";
import ViewButton from "../../../../components/admin/common/ViewButton";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

export default function EnrollmentsTable({
  enrollments = [],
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

  return (
    <div className="w-full font-['Inter',sans-serif]">
      {/* TABLE SCROLLER */}
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200/80 shadow-2xs">
        <table className="w-full text-left border-collapse min-w-[1120px]">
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
                onClick={() => onSort("uniqueId")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Unique ID</span>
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
                onClick={() => onSort("subscriptionPlan")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Subscription Plan</span>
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
                onClick={() => onSort("expiryDate")}
                className="py-3.5 px-4 cursor-pointer hover:bg-slate-100/70 transition-colors select-none whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span>Expiry Date</span>
                  {getSortIcon()}
                </div>
              </th>

              <th className="py-3.5 px-4 whitespace-nowrap">
                <span>Status</span>
              </th>

              {/* FIXED / STICKY ACTION COLUMN */}
              <th className="py-3.5 px-4 text-center whitespace-nowrap sticky right-0 z-20 bg-[#FAFBFD] shadow-[-6px_0_12px_rgba(0,0,0,0.03)]">
                <span>Action</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {enrollments.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-slate-400 text-xs">
                  No enrollments found matching your criteria.
                </td>
              </tr>
            ) : (
              enrollments.map((row, idx) => {
                const isExpired = row.status === "Expired";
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

                    {/* UNIQUE ID */}
                    <td className="py-3.5 px-4 text-xs font-medium text-[#005DF6] whitespace-nowrap">
                      {row.uniqueId}
                    </td>

                    {/* NAME */}
                    <td className="py-3.5 px-4 text-xs font-medium text-slate-800 whitespace-nowrap">
                      {row.name}
                    </td>

                    {/* EMAIL */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-600 whitespace-nowrap">
                      {row.email}
                    </td>

                    {/* MOBILE */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-600 whitespace-nowrap">
                      {row.mobile}
                    </td>

                    {/* SUBSCRIPTION PLAN */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-700 whitespace-nowrap">
                      {row.subscriptionPlan}
                    </td>

                    {/* ENROLLMENT DATE */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-500 whitespace-nowrap">
                      {row.enrollmentDate}
                    </td>

                    {/* EXPIRY DATE */}
                    <td className="py-3.5 px-4 text-xs font-normal text-slate-500 whitespace-nowrap">
                      {row.expiryDate}
                    </td>

                    {/* STATUS BADGE */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {isExpired ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-rose-50 text-rose-600 border border-rose-200/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                          Expired
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Active
                        </span>
                      )}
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
