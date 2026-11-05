import React, { memo, useState, useMemo } from "react";
import { Info, ArrowUpDown } from "lucide-react";
import CommonPagination from "../../../../components/admin/common/CommonPagination";
import ViewButton from "../../../../components/admin/common/ViewButton";

/**
 * Status Badge Component with soft colored pills matching screenshot exactly
 */
export const StatusBadge = memo(function StatusBadge({ status }) {
  switch (status) {
    case "Rejected":
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]/60 whitespace-nowrap">
          Rejected
        </span>
      );
    case "Not Approved":
    case "Approved":
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#F5F3FF] text-[#7C3AED] border border-[#DDD6FE]/60 whitespace-nowrap">
          Not Approved
        </span>
      );
    case "Approved/Payment Due":
    case "Payment Due":
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-[#FFF7ED] text-[#EA580C] border border-[#FED7AA]/60 whitespace-nowrap">
          Approved/Payment Due
        </span>
      );
    case "Payment Completed":
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-normal bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]/60 whitespace-nowrap">
          Payment Completed
        </span>
      );
    case "Onboarded":
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-normal bg-[#F0FDFA] text-[#0D9488] border border-[#99F6E4]/60 whitespace-nowrap">
          Onboarded
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-normal bg-slate-100 text-slate-600 whitespace-nowrap">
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

  // Compute Time Cycle: Only for Approved/Payment Due (counted from Approved Date, 60 days down to minus e.g. -6 days left)
  const timeCycleDisplay = useMemo(() => {
    const st = student.currentStatus;

    if (st === "Payment Completed") {
      return { label: "Completed", style: { color: "#0D9488", background: "#F0FDFA", borderColor: "#99F6E4" } };
    }
    if (st === "Onboarded") {
      return { label: "Onboarded", style: { color: "#0D9488", background: "#F0FDFA", borderColor: "#99F6E4" } };
    }
    if (st === "Rejected") {
      return { label: "Rejected", style: { color: "#DC2626", background: "#FEF2F2", borderColor: "#FECACA" } };
    }

    // Days count ONLY happens for Approved/Payment Due
    if (st !== "Approved/Payment Due" && st !== "Payment Due") {
      return { label: "—", style: { color: "#94A3B8", background: "#F8FAFC", borderColor: "#E2E8F0" } };
    }

    if (!student.approvedDate || student.approvedDate === "—") {
      return { label: "60 days left", style: { color: "#16A34A", background: "#F0FDF4", borderColor: "#86EFAC" } };
    }

    try {
      // Reliably parse "15 Apr 2026" or YYYY-MM-DD style dates
      const MONTHS = { Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11 };
      const parts = String(student.approvedDate).trim().split(" ");
      let appDate;
      if (parts.length === 3 && MONTHS[parts[1]] !== undefined) {
        appDate = new Date(Number(parts[2]), MONTHS[parts[1]], Number(parts[0]));
      } else {
        appDate = new Date(student.approvedDate);
      }

      if (!appDate || isNaN(appDate.getTime())) {
        return { label: "60 days left", style: { color: "#16A34A", background: "#F0FDF4", borderColor: "#86EFAC" } };
      }

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      appDate.setHours(0, 0, 0, 0);
      const daysPassed = Math.floor((today - appDate) / (1000 * 60 * 60 * 24));
      const remaining = 60 - daysPassed;

      if (remaining < 0) {
        // Can go into minus as requested: e.g. "-6 days left"
        return {
          label: `${remaining} days left`,
          style: { color: "#DC2626", background: "#FEF2F2", borderColor: "#FECACA" },
        };
      }
      if (remaining === 0) {
        return { label: "0 days left", style: { color: "#DC2626", background: "#FEF2F2", borderColor: "#FECACA" } };
      }
      if (remaining <= 10) {
        return {
          label: `${remaining} days left`,
          style: { color: "#EA580C", background: "#FFF7ED", borderColor: "#FED7AA" },
        };
      }
      return {
        label: `${remaining} days left`,
        style: { color: "#16A34A", background: "#F0FDF4", borderColor: "#86EFAC" },
      };
    } catch {
      return { label: "60 days left", style: { color: "#16A34A", background: "#F0FDF4", borderColor: "#86EFAC" } };
    }
  }, [student.approvedDate, student.currentStatus]);

  return (
    <tr className="hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600">
      {/* Checkbox */}
      <td className="px-3 py-2.5 text-center">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(student.id)}
          className="w-4 h-4 rounded text-[#0A58D0] border-slate-300 focus:ring-[#0A58D0] cursor-pointer"
        />
      </td>

      {/* S.No */}
      <td className="px-3 py-2.5 text-center font-normal text-slate-400">
        {student.sNo}
      </td>

      {/* Unique ID */}
      <td className="px-3 py-2.5 font-normal text-blue-600 whitespace-nowrap">
        {student.uniqueId}
      </td>

      {/* Name with Avatar Initials */}
      <td className="px-3 py-2.5 whitespace-nowrap">
        <div className="flex items-center gap-2.5">
          <span className="font-normal text-slate-700 group-hover:text-[#0A58D0] transition-colors">
            {student.name}
          </span>
        </div>
      </td>

      {/* Email */}
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {student.email}
      </td>

      {/* Phone */}
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {student.phone}
      </td>

      {/* Job Role */}
      <td className="px-3 py-2.5 text-slate-600 whitespace-nowrap font-normal">
        {student.jobRole}
      </td>

      {/* Registration Date */}
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {student.registrationDate}
      </td>

      {/* Approved Date */}
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {student.approvedDate || "—"}
      </td>

      {/* Time Cycle */}
      <td className="px-3 py-2.5 whitespace-nowrap">
        <span
          style={{
            ...timeCycleDisplay.style,
            borderWidth: "1px",
            borderStyle: "solid",
          }}
          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap"
        >
          {timeCycleDisplay.label}
        </span>
      </td>

      {/* Payment Complete Date */}
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {student.paymentCompleteDate || "—"}
      </td>

      {/* Current Status */}
      <td className="px-3 py-2.5 whitespace-nowrap">
        <StatusBadge status={student.currentStatus} />
      </td>

      {/* Payment Details with Info Tooltip */}
      <td className="px-3 py-2.5 whitespace-nowrap relative">
        <div className="inline-flex items-center gap-1.5 font-normal text-slate-600">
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
                  <span className="text-slate-400 font-normal">Paid:</span>
                  <span className="font-medium text-emerald-400">{student.paidAmount}</span>
                </div>
                <div className="flex justify-between py-0.5 border-b border-slate-700">
                  <span className="text-slate-400 font-normal">Total:</span>
                  <span className="font-medium">{student.totalAmount}</span>
                </div>
                <div className="flex justify-between py-0.5 pt-1">
                  <span className="text-slate-400 font-normal">Status:</span>
                  <span className="font-medium text-sky-400">{student.currentStatus}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </td>

      {/* Sticky View Action */}
      <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
        <ViewButton
          onClick={() => onViewStudent(student)}
          label="View"
        />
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
  onPageSizeChange,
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

  return (
    <div className="w-full flex flex-col">
      {/* Responsive Table Scroll Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1200px]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 select-none">
              <th className="px-3.5 py-3 text-center w-10">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={handleToggleSelectAll}
                  className="w-4 h-4 rounded text-[#0A58D0] border-slate-300 focus:ring-[#0A58D0] cursor-pointer"
                />
              </th>
              <th className="px-3 py-3 text-center w-12 font-medium text-slate-400">S.No</th>
              <th
                onClick={() => onSort && onSort("uniqueId")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Unique ID</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("name")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Name</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("email")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Email</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("phone")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Phone</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("jobRole")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Job Role</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("registrationDate")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Registration Date</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("approvedDate")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Approved Date</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                className="px-3 py-3 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Time Cycle</span>
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("paymentCompleteDate")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Payment Complete Date</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("currentStatus")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Current Status</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => onSort && onSort("paidAmount")}
                className="px-3 py-3 cursor-pointer hover:text-slate-600 font-medium text-slate-400"
              >
                <div className="flex items-center gap-1">
                  <span>Payment Details</span>
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="px-3.5 py-3 text-center sticky right-0 bg-[#FAFBFD] border-l border-slate-200/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 w-24 font-medium text-slate-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={14} className="py-12 text-center text-slate-400 text-sm">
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

      {/* Shared Common Pagination with [10, 25, 50, 100, 500, 1000] */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalCount}
        rowsPerPage={pageSize}
        onPageChange={onPageChange}
        onRowsPerPageChange={onPageSizeChange}
      />
    </div>
  );
});
