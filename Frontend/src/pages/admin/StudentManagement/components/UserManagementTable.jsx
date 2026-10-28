import React, { memo, useState, useMemo } from "react";
import {
  Eye,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Ban,
  ShieldCheck,
} from "lucide-react";

import CandidateViewModal from "../../../../components/admin/common/CandidateViewModal";
export { CandidateViewModal };

/**
 * Memoized User Table Row for peak rendering performance
 */
export const UserTableRow = memo(function UserTableRow({
  user,
  onView,
  onBlock,
  onDelete,
}) {
  const isBlocked = Boolean(user.isBlocked || user.status === "Blocked");

  return (
    <tr
      className={`transition-colors border-b border-slate-100 text-[11px] font-normal ${
        isBlocked
          ? "bg-rose-50/25 hover:bg-rose-50/40 text-slate-500"
          : "hover:bg-blue-50/30 text-slate-600"
      }`}
    >
      <td className="px-3 py-2.5 text-center font-normal text-slate-400">
        {user.sNo}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
        {user.name}
      </td>
      <td className="px-3 py-2.5 font-normal text-blue-600 whitespace-nowrap">
        {user.uniqueId}
      </td>
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {user.email}
      </td>
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {user.mobileNo}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal ${user.gender === "Female"
            ? "bg-purple-50 text-purple-600 border border-purple-200/60"
            : user.gender === "Male"
              ? "bg-blue-50 text-blue-600 border border-blue-200/60"
              : "bg-slate-50 text-slate-600 border border-slate-200/60"
            }`}
        >
          {user.gender}
        </span>
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap font-normal text-slate-500">
        {user.passingYear}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.currentState}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.currentCity}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.birthplaceState}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.collegeState}</td>
      <td className="px-3 py-2.5 text-center font-normal text-slate-600 whitespace-nowrap">
        {user.tenthPercentage}
      </td>
      <td className="px-3 py-2.5 text-center font-normal text-slate-600 whitespace-nowrap">
        {user.twelfthPercentage}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-600 whitespace-nowrap max-w-[140px] truncate" title={user.collegeName}>
        {user.collegeName}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.degree}</td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${user.internshipExp === "Yes"
            ? "bg-emerald-50 text-emerald-600 border border-emerald-200/60"
            : "bg-slate-100 text-slate-500"
            }`}
        >
          {user.internshipExp}
        </span>
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${user.fullTimeExp === "Yes"
            ? "bg-blue-50 text-blue-600 border border-blue-200/60"
            : "bg-slate-100 text-slate-500"
            }`}
        >
          {user.fullTimeExp}
        </span>
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap font-normal text-slate-500">{user.totalExp}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-700">
        {user.whichRoleLookingFor || user.role || user.preferredProfile || "N/A"}
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        {(() => {
          const isComplete =
            user.status === "Complete Profile" ||
            user.status === "Completed" ||
            user.status === "Active" ||
            user.profileCompleted === true;
          const pct =
            typeof user.profilePercentage === "number"
              ? user.profilePercentage
              : parseInt(user.profilePercentage, 10) || (isComplete ? 100 : 45);
          const isFull = pct >= 100;
          return (
            <div className="inline-flex items-center gap-1.5 justify-center">
              <span
                className={`text-[11px] font-normal min-w-[28px] text-right ${
                  isFull
                    ? "text-emerald-600"
                    : pct >= 50
                    ? "text-blue-600"
                    : "text-amber-600"
                }`}
              >
                {pct}%
              </span>
              <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden inline-block">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isFull
                      ? "bg-emerald-500"
                      : pct >= 50
                      ? "bg-[#0A58D0]"
                      : "bg-amber-500"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                />
              </div>
            </div>
          );
        })()}
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        {(() => {
          if (isBlocked) {
            return (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-normal border bg-rose-50 text-rose-600 border-rose-200/70">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Blocked
              </span>
            );
          }
          const isComplete =
            user.status === "Complete Profile" ||
            user.status === "Completed" ||
            user.status === "Active" ||
            user.profileCompleted === true;
          return (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-normal border ${isComplete
                  ? "bg-emerald-50 text-emerald-600 border-emerald-200/70"
                  : "bg-amber-50 text-amber-600 border-amber-200/70"
                }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${isComplete ? "bg-emerald-500" : "bg-amber-500"
                  }`}
              />
              {isComplete ? "Complete Profile" : "Incomplete Profile"}
            </span>
          );
        })()}
      </td>
      <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
        <button
          type="button"
          onClick={() => onView(user)}
          title="View Candidate Profile"
          className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50/70 hover:bg-[#0A58D0] text-[#0A58D0] hover:text-white border border-blue-200/80 hover:border-[#0A58D0] rounded-md text-[11px] font-normal transition-all cursor-pointer shadow-2xs"
        >
          <Eye className="w-3 h-3" />
          <span>View</span>
        </button>
      </td>
    </tr>
  );
});

/**
 * Reusable Pagination controls with dynamic page windowing
 */
export const TablePagination = memo(function TablePagination({
  currentPage = 1,
  totalPages = 490,
  totalRecords = 4892,
  recordsPerPage = 10,
  onPageChange,
  onRecordsPerPageChange,
}) {
  const startRecord = (currentPage - 1) * recordsPerPage + 1;
  const endRecord = Math.min(currentPage * recordsPerPage, totalRecords);

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  }, [currentPage, totalPages]);

  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 500, 1000];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-white border-t border-slate-100 rounded-b-2xl text-[11px] text-slate-400 font-normal">
      <div>
        Showing <span className="font-medium text-slate-600">{startRecord}</span> -{" "}
        <span className="font-medium text-slate-600">{endRecord}</span> of{" "}
        <span className="font-medium text-slate-600">{totalRecords.toLocaleString()}</span> users
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        {/* Rows Per Page Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400 font-normal">Rows per page:</span>
          <select
            value={recordsPerPage}
            onChange={(e) => onRecordsPerPageChange?.(Number(e.target.value))}
            className="h-7 px-2 rounded-md border border-slate-200 bg-white text-[11px] text-slate-600 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer font-normal shadow-2xs"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        {/* Page Numbers */}
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="w-7 h-7 rounded-md border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          {pageNumbers.map((p, idx) => {
            if (p === "...") {
              return (
                <span
                  key={`dots-${idx}`}
                  className="w-6 h-7 flex items-center justify-center text-[11px] text-slate-300 select-none"
                >
                  ...
                </span>
              );
            }
            const isActive = currentPage === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => onPageChange(p)}
                className={`h-7 min-w-[28px] px-2 rounded-md text-[11px] font-normal transition-all cursor-pointer ${isActive
                  ? "bg-[#0A58D0] text-white shadow-2xs font-medium"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }`}
              >
                {p}
              </button>
            );
          })}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="w-7 h-7 rounded-md border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
});

/**
 * Main UserManagementTable Component
 */
const UserManagementTable = memo(function UserManagementTable({
  users = [],
  totalCount = 4892,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  onPageSizeChange,
  isLoading = false,
  onBlock,
  onDelete,
}) {
  const [selectedUser, setSelectedUser] = useState(null);

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <>
      <div className="w-full">
        {/* Responsive Table Scroll Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1800px]">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/70 text-[11px] font-medium text-slate-500">
                <th className="px-3 py-2.5 text-center">S.No</th>
                <th className="px-3 py-2.5">Name</th>
                <th className="px-3 py-2.5">Unique ID</th>
                <th className="px-3 py-2.5">Email ID</th>
                <th className="px-3 py-2.5">Mobile No</th>
                <th className="px-3 py-2.5">Gender</th>
                <th className="px-3 py-2.5 text-center">Passing Year</th>
                <th className="px-3 py-2.5">Current State</th>
                <th className="px-3 py-2.5">Current City</th>
                <th className="px-3 py-2.5">Birthplace State</th>
                <th className="px-3 py-2.5">College State</th>
                <th className="px-3 py-2.5 text-center">10th %</th>
                <th className="px-3 py-2.5 text-center">12th %</th>
                <th className="px-3 py-2.5">College Name</th>
                <th className="px-3 py-2.5">Degree</th>
                <th className="px-3 py-2.5 text-center">Internship Exp.</th>
                <th className="px-3 py-2.5 text-center">Full Time Exp.</th>
                <th className="px-3 py-2.5 text-center">Total Exp.</th>
                <th className="px-3 py-2.5 whitespace-nowrap">
                  Which role are you looking for? <span className="text-red-500">*</span>
                </th>
                <th className="px-3 py-2.5 text-center whitespace-nowrap">Profile %</th>

                <th className="px-3 py-2.5 text-center whitespace-nowrap">Status</th>
                <th className="px-3 py-2.5 text-center sticky right-0 bg-[#F8FAFC] border-l border-slate-200/70 text-slate-500 font-medium z-20">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={22} className="py-12 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2 text-sm">
                      <div className="w-4 h-4 border-2 border-[#0A58D0] border-t-transparent rounded-full animate-spin" />
                      <span>Loading registered users...</span>
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={22} className="py-12 text-center text-slate-400 text-sm">
                    No users found matching your selected filters.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <UserTableRow
                    key={user.id || user.uniqueId}
                    user={user}
                    onView={(u) => setSelectedUser(u)}
                    onBlock={onBlock}
                    onDelete={onDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Reusable Pagination Footer */}
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalRecords={totalCount}
          recordsPerPage={pageSize}
          onPageChange={onPageChange}
          onRecordsPerPageChange={onPageSizeChange}
        />
      </div>

      {/* Modal on View */}
      {selectedUser && (
        <CandidateViewModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onBlock={onBlock}
          onDelete={onDelete}
        />
      )}
    </>
  );
});

export default UserManagementTable;
