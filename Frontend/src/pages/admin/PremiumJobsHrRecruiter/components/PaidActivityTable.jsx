import { memo, useState, useMemo, useEffect } from "react";
import { Search, Download, ChevronDown, RotateCcw, X } from "lucide-react";
import CommonPagination from "../../../../components/admin/common/CommonPagination";
import DateRangePickerPopover from "../../../../components/admin/common/DateRangePickerPopover";
import {
  JOB_CATEGORY_OPTIONS,
  TIME_FILTER_OPTIONS,
  INTERVIEW_STATUS_OPTIONS,
} from "../data/mockManagedHiringData";


const getTodayIso = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const PaidActivityTable = memo(function PaidActivityTable({
  paidActivity = [],
  hrAccounts = [],
  onExport,
}) {
  const todayStr = useMemo(() => getTodayIso(), []);

  // Isolated local filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHr, setSelectedHr] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All job categories");
  const [selectedInterviewStatus, setSelectedInterviewStatus] = useState(
    "All interview statuses"
  );
  const [timeFilter, setTimeFilter] = useState("All time");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // Local pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
    selectedHr !== "All" ||
    selectedCategory !== "All job categories" ||
    selectedInterviewStatus !== "All interview statuses" ||
    timeFilter !== "All time" ||
    dateFrom ||
    dateTo
  );

  // Filtering isolated to this table
  const filteredActivity = useMemo(() => {
    return paidActivity.filter((item) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const studentIdVal = String(item.studentId || item.student_id || item.studentID || item.userId || "").toLowerCase();
        const emailVal = String(item.email || item.emailId || item.studentEmail || "").toLowerCase();
        const mobileVal = String(item.mobile || item.phone || item.mobileNumber || item.phoneNumber || "").toLowerCase();
        const matches =
          (item.txnId && item.txnId.toLowerCase().includes(q)) ||
          studentIdVal.includes(q) ||
          (item.studentName && item.studentName.toLowerCase().includes(q)) ||
          emailVal.includes(q) ||
          mobileVal.includes(q) ||
          (item.jobRole && item.jobRole.toLowerCase().includes(q)) ||
          (item.upiId && item.upiId.toLowerCase().includes(q)) ||
          (item.assignedHr && item.assignedHr.toLowerCase().includes(q));
        if (!matches) return false;
      }

      if (selectedHr !== "All" && item.assignedHr !== selectedHr) {
        return false;
      }

      if (
        selectedCategory !== "All job categories" &&
        item.category !== selectedCategory
      ) {
        return false;
      }

      if (
        selectedInterviewStatus !== "All interview statuses" &&
        item.interviewStatus !== selectedInterviewStatus
      ) {
        return false;
      }

      if (dateFrom && item.dateTime) {
        const itemD = item.dateTime.slice(0, 10);
        if (itemD < dateFrom) return false;
      }

      if (dateTo && item.dateTime) {
        const itemD = item.dateTime.slice(0, 10);
        if (itemD > dateTo) return false;
      }

      if (timeFilter && timeFilter !== "All time") {
        const itemD = item.dateTime ? item.dateTime.slice(0, 10) : "";
        if (timeFilter === "Today") {
          if (itemD !== todayStr) return false;
        } else if (timeFilter === "This month") {
          if (!itemD.startsWith(todayStr.slice(0, 7))) return false;
        } else if (timeFilter === "This year") {
          if (!itemD.startsWith(todayStr.slice(0, 4))) return false;
        } else if (timeFilter === "This week") {
          const itemDate = new Date(itemD);
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          if (itemDate < weekAgo) return false;
        }
      }

      return true;
    });
  }, [
    paidActivity,
    searchQuery,
    selectedHr,
    selectedCategory,
    selectedInterviewStatus,
    timeFilter,
    dateFrom,
    dateTo,
    todayStr,
  ]);

  // Reset page when local filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchQuery,
    selectedHr,
    selectedCategory,
    selectedInterviewStatus,
    timeFilter,
    dateFrom,
    dateTo,
  ]);

  // Clean filter reset
  const handleReset = () => {
    setSearchQuery("");
    setSelectedHr("All");
    setSelectedCategory("All job categories");
    setSelectedInterviewStatus("All interview statuses");
    setTimeFilter("All time");
    setDateFrom("");
    setDateTo("");
    setCurrentPage(1);
  };

  // Pagination calculation
  const totalItems = filteredActivity.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage) || 1;
  const paginatedActivity = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredActivity.slice(start, start + rowsPerPage);
  }, [filteredActivity, currentPage, rowsPerPage]);

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case "Internships":
        return "bg-blue-50 text-[#005DF6] border-blue-200/70";
      case "Fresher jobs":
        return "bg-purple-50 text-purple-700 border-purple-200/70";
      case "Experienced jobs":
        return "bg-amber-50 text-amber-700 border-amber-200/70";
      default:
        return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

  const getInterviewStatusBadgeClass = (status) => {
    switch (status) {
      case "Completed":
        return "bg-emerald-50 text-emerald-600 border-emerald-200/70";
      case "Pending":
        return "bg-amber-50 text-amber-600 border-amber-200/70";
      case "INTERVIEW STATUS":
      case "Scheduled":
        return "bg-blue-50 text-[#005DF6] border-blue-200/70";
      case "Cancelled":
        return "bg-rose-50 text-rose-600 border-rose-200/70";
      default:
        return "bg-slate-100 text-slate-500 border-slate-200";
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs font-['Inter',sans-serif]">
      {/* Header Section */}
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-t-2xl">
        <div>
          <h2 className="text-base font-semibold text-slate-800 tracking-tight">
            Paid Application Activity
          </h2>

        </div>

        <button
          type="button"
          onClick={() => onExport && onExport(filteredActivity)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/90 hover:bg-slate-50 hover:border-slate-300 rounded-lg text-xs font-normal text-slate-700 shadow-2xs transition-all cursor-pointer self-start sm:self-auto shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>Export Activity</span>
        </button>
      </div>

      {/* Local Filter Toolbar */}
      <div className="p-3.5 sm:p-4 border-b border-slate-100 bg-[#FAFBFD] space-y-3">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5 flex-wrap">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transaction, student ID, name, email, mobile, job or UPI ID..."
              className="w-full h-9 pl-9 pr-8 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 placeholder:text-slate-400 outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Assigned HR filter */}
          <div className="relative">
            <select
              value={selectedHr}
              onChange={(e) => setSelectedHr(e.target.value)}
              className={`appearance-none h-9 pl-3 pr-8 rounded-lg text-xs font-normal transition-all shadow-2xs cursor-pointer outline-none ${selectedHr !== "All"
                ? "bg-blue-50/70 border border-[#005DF6]/40 text-[#005DF6] font-medium"
                : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
            >
              <option value="All">HR: All</option>
              {hrAccounts.map((hr) => (
                <option key={hr.id} value={hr.name}>
                  {hr.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${selectedHr !== "All" ? "text-[#005DF6]" : "text-slate-400"
                }`}
            />
          </div>

          {/* Job category filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`appearance-none h-9 pl-3 pr-8 rounded-lg text-xs font-normal transition-all shadow-2xs cursor-pointer outline-none ${selectedCategory !== "All job categories"
                ? "bg-blue-50/70 border border-[#005DF6]/40 text-[#005DF6] font-medium"
                : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
            >
              {JOB_CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All job categories" ? "Category: All" : cat}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${selectedCategory !== "All job categories"
                ? "text-[#005DF6]"
                : "text-slate-400"
                }`}
            />
          </div>

          {/* Interview status filter */}
          <div className="relative">
            <select
              value={selectedInterviewStatus}
              onChange={(e) => setSelectedInterviewStatus(e.target.value)}
              className={`appearance-none h-9 pl-3 pr-8 rounded-lg text-xs font-normal transition-all shadow-2xs cursor-pointer outline-none ${selectedInterviewStatus !== "All interview statuses"
                ? "bg-blue-50/70 border border-[#005DF6]/40 text-[#005DF6] font-medium"
                : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
            >
              {INTERVIEW_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st === "All interview statuses" ? "Interview Status: All" : st}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${selectedInterviewStatus !== "All interview statuses"
                ? "text-[#005DF6]"
                : "text-slate-400"
                }`}
            />
          </div>

          {/* Time filter selector */}
          <div className="relative">
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className={`appearance-none h-9 pl-3 pr-8 rounded-lg text-xs font-normal transition-all shadow-2xs cursor-pointer outline-none ${timeFilter !== "All time"
                ? "bg-blue-50/70 border border-[#005DF6]/40 text-[#005DF6] font-medium"
                : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
            >
              {TIME_FILTER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === "All time" ? "Period: All" : opt}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${timeFilter !== "All time" ? "text-[#005DF6]" : "text-slate-400"
                }`}
            />
          </div>

          {/* Date range picker popover */}
          <DateRangePickerPopover
            label="Payment Date"
            startDate={dateFrom}
            endDate={dateTo}
            placeholder="Select Date Range"
            referenceDate="2026-10-27"
            onChange={({ startDate, endDate }) => {
              setDateFrom(startDate || "");
              setDateTo(endDate || "");
            }}
            onClear={() => {
              setDateFrom("");
              setDateTo("");
            }}
          />

          {/* Reset filter button */}
          <button
            type="button"
            onClick={handleReset}
            disabled={!hasActiveFilters}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-normal transition-all shadow-2xs whitespace-nowrap ${hasActiveFilters
              ? "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 cursor-pointer"
              : "bg-slate-50/80 border border-slate-200/60 text-slate-400 cursor-not-allowed opacity-60"
              }`}
          >
            <RotateCcw className="w-3 h-3 text-slate-400" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1450px]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 select-none">
              <th className="px-3 py-3 text-center w-12">S.No</th>
              <th className="px-3 py-3">Transaction ID</th>
              <th className="px-3 py-3">Student ID</th>
              <th className="px-3 py-3">Student Name</th>
              <th className="px-3 py-3">Email ID</th>
              <th className="px-3 py-3">Mobile No</th>
              <th className="px-3 py-3">Job / Role</th>
              <th className="px-3 py-3 text-center">Category</th>
              <th className="px-3 py-3">Assigned HR</th>
              <th className="px-3 py-3 text-center">Payment</th>
              <th className="px-3 py-3">Date & Time</th>
              <th className="px-3 py-3">UPI ID</th>
              <th className="px-3 py-3 text-center">Payment Method</th>
              <th className="px-3 py-3 text-center">Interview Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-[11px] text-slate-600">
            {paginatedActivity.length === 0 ? (
              <tr>
                <td colSpan={14} className="py-12 text-center text-slate-400 font-normal text-xs">
                  No paid application records found.
                </td>
              </tr>
            ) : (
              paginatedActivity.map((item) => (
                <tr
                  key={item.txnId}
                  className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600"
                >
                  <td className="px-3 py-2.5 text-center font-normal text-slate-400 whitespace-nowrap">
                    {item.sNo}
                  </td>
                  <td className="px-3 py-2.5 font-normal text-blue-600 whitespace-nowrap">
                    {item.txnId}
                  </td>
                  <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
                    {item.studentId || item.student_id || item.studentID || item.userId || "—"}
                  </td>
                  <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
                    {item.studentName || item.name || "—"}
                  </td>
                  <td className="px-3 py-2.5 font-normal text-slate-600 whitespace-nowrap">
                    {item.email || item.emailId || item.studentEmail || "—"}
                  </td>
                  <td className="px-3 py-2.5 font-normal text-slate-600 whitespace-nowrap">
                    {item.mobile || item.phone || item.mobileNumber || item.phoneNumber || "—"}
                  </td>
                  <td className="px-3 py-2.5 text-slate-700 font-normal whitespace-nowrap">
                    {item.jobRole}
                  </td>
                  <td className="px-3 py-2.5 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal border ${getCategoryBadgeClass(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-700 font-normal whitespace-nowrap">
                    {item.assignedHr}
                  </td>
                  <td className="px-3 py-2.5 text-center font-normal text-slate-700 whitespace-nowrap">
                    {item.formattedPayment}
                  </td>
                  <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                    {item.dateTime}
                  </td>
                  <td className="px-3 py-2.5 text-slate-500 font-normal whitespace-nowrap">
                    {item.upiId}
                  </td>
                  <td className="px-3 py-2.5 text-center whitespace-nowrap font-normal text-slate-600">
                    {item.paymentMethod}
                  </td>
                  <td className="px-3 py-2.5 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-normal border ${getInterviewStatusBadgeClass(
                        item.interviewStatus
                      )}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${item.interviewStatus === "Completed"
                            ? "bg-emerald-500"
                            : item.interviewStatus === "Pending"
                              ? "bg-amber-500"
                              : "bg-slate-400"
                          }`}
                      />
                      {item.interviewStatus || "Pending"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Common Pagination */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={(size) => {
          setRowsPerPage(size);
          setCurrentPage(1);
        }}
      />
    </div>
  );
});

export default PaidActivityTable;
