import React, { memo, useState, useMemo } from "react";
import {
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Info,
  ArrowUpDown,
  Check,
  Eye,
  FileCheck,
  CreditCard,
  Mail,
} from "lucide-react";

/**
 * Status Badge Component with soft colored pills matching screenshot exactly
 */
export const StatusBadge = memo(function StatusBadge({ status }) {
  switch (status) {
    case "Registration Completed":
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/60 whitespace-nowrap">
          Registration Completed
        </span>
      );
    case "Not Approved":
    case "Approved":
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F3FF] text-[#7C3AED] border border-[#DDD6FE]/60 whitespace-nowrap">
          Not Approved
        </span>
      );
    case "Approved/Payment Due":
    case "Payment Due":
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]/60 whitespace-nowrap">
          Approved/Payment Due
        </span>
      );
    case "Payment Completed":
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]/60 whitespace-nowrap">
          Payment Completed
        </span>
      );
    case "Onboarded":
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#F0FDFA] text-[#0D9488] border border-[#99F6E4]/60 whitespace-nowrap">
          Onboarded
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 whitespace-nowrap">
          {status}
        </span>
      );
  }
});

/**
 * Table Row Component
 */
export const LaunchpadTableRow = memo(function LaunchpadTableRow({
  student,
  isSelected,
  onToggleSelect,
  onViewStudent,
}) {
  const [showPaymentInfo, setShowPaymentInfo] = useState(false);

  return (
    <tr className="group hover:bg-[#F8FAFD] transition-colors border-b border-slate-100/90 text-xs sm:text-[13px] text-slate-700">
      {/* Checkbox */}
      <td className="px-3.5 py-3.5 text-center">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(student.id)}
          className="w-4 h-4 rounded text-[#0A58D0] border-slate-300 focus:ring-[#0A58D0] cursor-pointer"
        />
      </td>

      {/* S.No */}
      <td className="px-3 py-3.5 text-center font-medium text-slate-500">
        {student.sNo}
      </td>

      {/* Unique ID */}
      <td className="px-3 py-3.5 font-medium text-slate-700 whitespace-nowrap">
        {student.uniqueId}
      </td>

      {/* Name with Avatar Initials */}
      <td className="px-3 py-3.5 whitespace-nowrap">
        <div className="flex items-center gap-2.5">

          <span className="font-semibold text-slate-900 group-hover:text-[#0A58D0] transition-colors">
            {student.name}
          </span>
        </div>
      </td>

      {/* Email */}
      <td className="px-3 py-3.5 text-slate-600 whitespace-nowrap font-normal">
        {student.email}
      </td>

      {/* Phone */}
      <td className="px-3 py-3.5 text-slate-700 whitespace-nowrap font-medium">
        {student.phone}
      </td>

      {/* Job Role */}
      <td className="px-3 py-3.5 text-slate-800 whitespace-nowrap font-medium">
        {student.jobRole}
      </td>

      {/* Registration Date */}
      <td className="px-3 py-3.5 text-slate-600 whitespace-nowrap">
        {student.registrationDate}
      </td>

      {/* Current Status */}
      <td className="px-3 py-3.5 whitespace-nowrap">
        <StatusBadge status={student.currentStatus} />
      </td>

      {/* Payment Details with Info Tooltip */}
      <td className="px-3 py-3.5 whitespace-nowrap relative">
        <div className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
          <span>
            {student.paidAmount} / {student.totalAmount}
          </span>
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setShowPaymentInfo(true)}
              onMouseLeave={() => setShowPaymentInfo(false)}
              className="text-slate-400 hover:text-[#0A58D0] transition-colors p-0.5 rounded cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
            {showPaymentInfo && (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 w-44 bg-slate-900 text-white rounded-lg p-2 text-[11px] z-50 shadow-xl pointer-events-none">
                <div className="flex justify-between py-0.5 border-b border-slate-700">
                  <span className="text-slate-400">Paid:</span>
                  <span className="font-semibold text-emerald-400">{student.paidAmount}</span>
                </div>
                <div className="flex justify-between py-0.5 border-b border-slate-700">
                  <span className="text-slate-400">Total:</span>
                  <span className="font-semibold">{student.totalAmount}</span>
                </div>
                <div className="flex justify-between py-0.5 pt-1">
                  <span className="text-slate-400">Status:</span>
                  <span className="font-semibold text-sky-400">{student.currentStatus}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </td>

      {/* Sticky View Action */}
      <td className="px-3 py-3.5 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F8FAFD] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
        <button
          type="button"
          onClick={() => onViewStudent(student)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50/70 hover:bg-[#0A58D0] text-[#0A58D0] hover:text-white border border-blue-200/90 hover:border-[#0A58D0] rounded-lg text-xs font-semibold transition-all cursor-pointer active:scale-95 shadow-2xs"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View</span>
        </button>
      </td>
    </tr>
  );
});

/**
 * Main Table Component
 */
export default memo(function LaunchpadEnrollmentTable({
  students = [],
  totalCount = 248,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  onViewStudent,
  sortConfig = { key: "sNo", direction: "asc" },
  onSort,
}) {
  const [selectedIds, setSelectedIds] = useState([]);

  const isAllSelected =
    students.length > 0 && selectedIds.length === students.length;

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(students.map((s) => s.id));
    }
  };

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const startRecord = (currentPage - 1) * pageSize + 1;
  const endRecord = Math.min(currentPage * pageSize, totalCount);

  // Dynamic Windowed Pagination (< 1 2 3 4 5 ... 25 >)
  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }
    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  }, [currentPage, totalPages]);

  return (
    <div className="w-full flex flex-col">
      {/* Responsive Table Scroll Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1200px]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/90 text-[11px] font-bold text-slate-600 uppercase tracking-wider select-none">
              <th className="px-3.5 py-3.5 text-center w-10">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleToggleSelectAll}
                  className="w-4 h-4 rounded text-[#0A58D0] border-slate-300 focus:ring-[#0A58D0] cursor-pointer"
                />
              </th>
              <th className="px-3 py-3.5 text-center w-12">S.No</th>
              <th
                onClick={() => onSort && onSort("uniqueId")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Unique ID</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("name")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Name</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("email")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Email</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("phone")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Phone</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("jobRole")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Job Role</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("registrationDate")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Registration Date</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("currentStatus")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Current Status</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("paidAmount")}
                className="px-3 py-3.5 cursor-pointer hover:text-slate-900"
              >
                <div className="flex items-center gap-1">
                  <span>Payment Details</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="px-3.5 py-3.5 text-center sticky right-0 bg-[#FAFBFD] border-l border-slate-200/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 w-24">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={11} className="py-12 text-center text-slate-400 text-sm">
                  No students found matching your selected filters.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <LaunchpadTableRow
                  key={student.id}
                  student={student}
                  isSelected={selectedIds.includes(student.id)}
                  onToggleSelect={handleToggleSelect}
                  onViewStudent={onViewStudent}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer matching screenshot */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-white border-t border-slate-100">
        <div className="text-xs text-slate-500 font-medium">
          Showing <span className="font-semibold text-slate-700">{startRecord}</span> -{" "}
          <span className="font-semibold text-slate-700">{endRecord}</span> of{" "}
          <span className="font-semibold text-slate-900">{totalCount.toLocaleString()}</span> students
        </div>

        {/* Page Numbers */}
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="w-8 h-8 rounded-lg border border-slate-200 text-[#0A58D0] flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {pageNumbers.map((p, idx) => {
            if (p === "...") {
              return (
                <span
                  key={`dots-${idx}`}
                  className="w-7 h-8 flex items-center justify-center text-xs text-slate-400 select-none"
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
                className={`h-8 min-w-[32px] px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${isActive
                  ? "bg-[#0A58D0] text-white shadow-2xs"
                  : "text-slate-600 hover:bg-slate-100"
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
            className="w-8 h-8 rounded-lg border border-slate-200 text-[#0A58D0] flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
});
