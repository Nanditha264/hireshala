import React, { memo, useState, useMemo, useEffect } from "react";
import { Search, Download, ChevronDown } from "lucide-react";
import CommonPagination from "../../../../components/admin/common/CommonPagination";
import {
  JOB_CATEGORY_OPTIONS,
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
  const [dateFrom, setDateFrom] = useState(todayStr);
  const [dateTo, setDateTo] = useState(todayStr);
  const [dateRangeFilterActive, setDateRangeFilterActive] = useState(false);

  // Local pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filtering isolated to this table
  const filteredActivity = useMemo(() => {
    return paidActivity.filter((item) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          item.txnId.toLowerCase().includes(q) ||
          item.studentName.toLowerCase().includes(q) ||
          item.jobRole.toLowerCase().includes(q) ||
          item.upiId.toLowerCase().includes(q) ||
          item.assignedHr.toLowerCase().includes(q);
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

      if (dateRangeFilterActive && dateFrom && dateTo) {
        const itemD = item.dateTime.slice(0, 10);
        if (itemD < dateFrom || itemD > dateTo) return false;
      }

      return true;
    });
  }, [
    paidActivity,
    searchQuery,
    selectedHr,
    selectedCategory,
    selectedInterviewStatus,
    dateRangeFilterActive,
    dateFrom,
    dateTo,
  ]);

  // Reset page when local filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    searchQuery,
    selectedHr,
    selectedCategory,
    selectedInterviewStatus,
    dateRangeFilterActive,
    dateFrom,
    dateTo,
  ]);

  // Clean filter reset
  const handleReset = () => {
    setSearchQuery("");
    setSelectedHr("All");
    setSelectedCategory("All job categories");
    setSelectedInterviewStatus("All interview statuses");
    setDateFrom(todayStr);
    setDateTo(todayStr);
    setDateRangeFilterActive(false);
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

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden font-['Inter',sans-serif]">
      {/* Header Section */}
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800 tracking-tight">
            Paid Application Activity
          </h2>
          <p className="text-xs text-slate-500 font-normal mt-0.5">
            Successful student payments at ₹299 each. Filter by HR to inspect individual performance.
          </p>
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
      <div className="p-4 border-b border-slate-100 bg-[#FAFBFD] space-y-3">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5 flex-wrap">
          {/* Search bar */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transaction, student, job or UPI ID..."
              className="w-full h-9 pl-9 pr-4 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 placeholder:text-slate-400 outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all shadow-2xs"
            />
          </div>

          {/* Assigned HR filter */}
          <div className="relative">
            <select
              value={selectedHr}
              onChange={(e) => setSelectedHr(e.target.value)}
              className="appearance-none h-9 pl-3 pr-8 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] outline-none transition-all shadow-2xs cursor-pointer"
            >
              <option value="All">All HRs · View all applications</option>
              {hrAccounts.map((hr) => (
                <option key={hr.id} value={hr.name}>
                  {hr.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Job category filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none h-9 pl-3 pr-8 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] outline-none transition-all shadow-2xs cursor-pointer"
            >
              {JOB_CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Interview status filter */}
          <div className="relative">
            <select
              value={selectedInterviewStatus}
              onChange={(e) => setSelectedInterviewStatus(e.target.value)}
              className="appearance-none h-9 pl-3 pr-8 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] outline-none transition-all shadow-2xs cursor-pointer"
            >
              {INTERVIEW_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Date range pickers */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => {
                setDateFrom(e.target.value);
                setDateRangeFilterActive(true);
              }}
              className="h-9 px-2.5 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-600 outline-none hover:border-slate-300 focus:border-[#005DF6] transition-all shadow-2xs cursor-pointer"
            />
            <span className="text-slate-400 text-xs font-normal">to</span>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => {
                setDateTo(e.target.value);
                setDateRangeFilterActive(true);
              }}
              className="h-9 px-2.5 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-600 outline-none hover:border-slate-300 focus:border-[#005DF6] transition-all shadow-2xs cursor-pointer"
            />
          </div>

          {/* Reset filter button */}
          <button
            type="button"
            onClick={handleReset}
            className="h-9 px-3.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-xs font-normal text-slate-600 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1100px]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-medium text-slate-500 uppercase tracking-wider">
              <th className="px-4 py-3 text-center w-12">S.NO.</th>
              <th className="px-4 py-3">TRANSACTION ID</th>
              <th className="px-4 py-3">STUDENT NAME</th>
              <th className="px-4 py-3">JOB / ROLE</th>
              <th className="px-4 py-3 text-center">CATEGORY</th>
              <th className="px-4 py-3">ASSIGNED HR</th>
              <th className="px-4 py-3 text-center">PAYMENT</th>
              <th className="px-4 py-3">DATE & TIME</th>
              <th className="px-4 py-3">UPI ID</th>
              <th className="px-4 py-3 text-center">PAYMENT METHOD</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
            {paginatedActivity.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-slate-400 font-normal">
                  No paid application records found.
                </td>
              </tr>
            ) : (
              paginatedActivity.map((item) => (
                <tr
                  key={item.txnId}
                  className="hover:bg-slate-50/70 transition-colors group"
                >
                  <td className="px-4 py-3 text-center font-normal text-slate-400">
                    {item.sNo}
                  </td>
                  <td className="px-4 py-3 font-medium text-[#005DF6] whitespace-nowrap">
                    {item.txnId}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-700 whitespace-nowrap">
                    {item.studentName}
                  </td>
                  <td className="px-4 py-3 text-slate-600 font-normal whitespace-nowrap">
                    {item.jobRole}
                  </td>
                  <td className="px-4 py-3 text-center whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-normal border ${getCategoryBadgeClass(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 font-normal whitespace-nowrap">
                    {item.assignedHr}
                  </td>
                  <td className="px-4 py-3 text-center font-medium text-slate-700 whitespace-nowrap">
                    {item.formattedPayment}
                  </td>
                  <td className="px-4 py-3 text-slate-400 whitespace-nowrap font-mono text-[11px]">
                    {item.dateTime}
                  </td>
                  <td className="px-4 py-3 text-slate-500 font-normal whitespace-nowrap">
                    {item.upiId}
                  </td>
                  <td className="px-4 py-3 text-center whitespace-nowrap font-normal text-slate-600">
                    {item.paymentMethod}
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
