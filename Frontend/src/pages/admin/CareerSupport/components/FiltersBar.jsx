import React, { useState, useRef, useEffect } from "react";
import { Search, Calendar, ChevronDown, RotateCcw, Download } from "lucide-react";

export default function FiltersBar({
  search = "",
  onSearchChange,
  statusFilter = "All Status",
  onStatusChange,
  enrollmentStartDate = "",
  enrollmentEndDate = "",
  onEnrollmentDateChange,
  expiryStartDate = "",
  expiryEndDate = "",
  onExpiryDateChange,
  onResetFilters,
  onExport,
}) {
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [isExpiryOpen, setIsExpiryOpen] = useState(false);

  const statusDropdownRef = useRef(null);
  const enrollmentRef = useRef(null);
  const expiryRef = useRef(null);

  // Close popovers on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(e.target)) {
        setIsStatusOpen(false);
      }
      if (enrollmentRef.current && !enrollmentRef.current.contains(e.target)) {
        setIsEnrollmentOpen(false);
      }
      if (expiryRef.current && !expiryRef.current.contains(e.target)) {
        setIsExpiryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatRangeLabel = (start, end) => {
    if (start && end) return `${start} - ${end}`;
    if (start) return `From ${start}`;
    if (end) return `To ${end}`;
    return "From - To";
  };

  return (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-3 sm:gap-4 mb-6">
      {/* LEFT: SEARCH INPUT */}
      <div className="flex-1 min-w-[240px] max-w-xl">
        <div className="relative flex items-center">
          <Search size={16} className="absolute left-3.5 text-[#94A3B8] pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, unique ID, email ID or mobile no..."
            className="w-full h-10 pl-10 pr-3 rounded-xl border border-[#DCE3EC] bg-white text-xs sm:text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#165DF5] focus:ring-2 focus:ring-[#165DF5]/15 outline-none transition-all shadow-2xs"
          />
        </div>
      </div>

      {/* RIGHT CONTROLS: DATES, STATUS, RESET, EXPORT */}
      <div className="flex flex-wrap items-end gap-2.5 sm:gap-3">
        {/* ENROLLMENT DATE */}
        <div className="relative" ref={enrollmentRef}>
          <label className="block text-[11px] font-medium text-[#475569] mb-1">
            Enrollment Date
          </label>
          <button
            type="button"
            onClick={() => setIsEnrollmentOpen((prev) => !prev)}
            className="h-10 px-3 min-w-[145px] rounded-xl border border-[#DCE3EC] bg-white text-xs text-[#334155] font-medium flex items-center justify-between gap-2 shadow-2xs hover:border-[#94A3B8] transition-all cursor-pointer"
          >
            <span className="truncate">
              {formatRangeLabel(enrollmentStartDate, enrollmentEndDate)}
            </span>
            <Calendar size={14} className="text-[#64748B] shrink-0" />
          </button>

          {isEnrollmentOpen && (
            <div className="absolute left-0 lg:right-0 lg:left-auto top-full mt-1.5 z-40 bg-white border border-[#E2E8F0] rounded-xl shadow-xl p-3.5 w-64">
              <span className="text-xs font-semibold text-[#0F172A] block mb-2">
                Filter by Enrollment Date
              </span>
              <div className="space-y-2">
                <div>
                  <span className="text-[10px] text-gray-500 block mb-0.5">From</span>
                  <input
                    type="date"
                    value={enrollmentStartDate}
                    onChange={(e) => onEnrollmentDateChange(e.target.value, enrollmentEndDate)}
                    className="w-full h-8 px-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-[#165DF5]"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 block mb-0.5">To</span>
                  <input
                    type="date"
                    value={enrollmentEndDate}
                    onChange={(e) => onEnrollmentDateChange(enrollmentStartDate, e.target.value)}
                    className="w-full h-8 px-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-[#165DF5]"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onEnrollmentDateChange("", "");
                    setIsEnrollmentOpen(false);
                  }}
                  className="text-[11px] text-red-600 hover:underline font-medium"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setIsEnrollmentOpen(false)}
                  className="px-2.5 py-1 text-[11px] bg-[#165DF5] text-white rounded-md font-medium"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>

        {/* EXPIRY DATE */}
        <div className="relative" ref={expiryRef}>
          <label className="block text-[11px] font-medium text-[#475569] mb-1">
            Expiry Date
          </label>
          <button
            type="button"
            onClick={() => setIsExpiryOpen((prev) => !prev)}
            className="h-10 px-3 min-w-[145px] rounded-xl border border-[#DCE3EC] bg-white text-xs text-[#334155] font-medium flex items-center justify-between gap-2 shadow-2xs hover:border-[#94A3B8] transition-all cursor-pointer"
          >
            <span className="truncate">
              {formatRangeLabel(expiryStartDate, expiryEndDate)}
            </span>
            <Calendar size={14} className="text-[#64748B] shrink-0" />
          </button>

          {isExpiryOpen && (
            <div className="absolute left-0 lg:right-0 lg:left-auto top-full mt-1.5 z-40 bg-white border border-[#E2E8F0] rounded-xl shadow-xl p-3.5 w-64">
              <span className="text-xs font-semibold text-[#0F172A] block mb-2">
                Filter by Expiry Date
              </span>
              <div className="space-y-2">
                <div>
                  <span className="text-[10px] text-gray-500 block mb-0.5">From</span>
                  <input
                    type="date"
                    value={expiryStartDate}
                    onChange={(e) => onExpiryDateChange(e.target.value, expiryEndDate)}
                    className="w-full h-8 px-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-[#165DF5]"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 block mb-0.5">To</span>
                  <input
                    type="date"
                    value={expiryEndDate}
                    onChange={(e) => onExpiryDateChange(expiryStartDate, e.target.value)}
                    className="w-full h-8 px-2 border border-slate-200 rounded-lg text-xs outline-none focus:border-[#165DF5]"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    onExpiryDateChange("", "");
                    setIsExpiryOpen(false);
                  }}
                  className="text-[11px] text-red-600 hover:underline font-medium"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setIsExpiryOpen(false)}
                  className="px-2.5 py-1 text-[11px] bg-[#165DF5] text-white rounded-md font-medium"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </div>

        {/* STATUS DROPDOWN */}
        <div className="relative" ref={statusDropdownRef}>
          <label className="block text-[11px] font-medium text-[#475569] mb-1">
            Status
          </label>
          <button
            type="button"
            onClick={() => setIsStatusOpen((prev) => !prev)}
            className="h-10 px-3 min-w-[130px] rounded-xl border border-[#DCE3EC] bg-white text-xs text-[#334155] font-medium flex items-center justify-between gap-2 shadow-2xs hover:border-[#94A3B8] transition-all cursor-pointer"
          >
            <span>{statusFilter === "All Status" ? "Select Status" : statusFilter}</span>
            <ChevronDown
              size={14}
              className={`text-[#64748B] transition-transform ${isStatusOpen ? "rotate-180 text-[#165DF5]" : ""}`}
            />
          </button>

          {isStatusOpen && (
            <div className="absolute right-0 top-full mt-1.5 z-40 bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1 w-36 overflow-hidden">
              {["All Status", "Active", "Expired"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    onStatusChange(st);
                    setIsStatusOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors ${
                    statusFilter === st
                      ? "bg-blue-50 text-[#165DF5] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RESET FILTERS */}
        <button
          type="button"
          onClick={onResetFilters}
          className="h-10 px-3.5 sm:px-4 rounded-xl border border-[#BFDBFE] text-[#165DF5] bg-white hover:bg-blue-50/70 text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
        >
          <RotateCcw size={14} className="text-[#165DF5]" />
          <span>Reset Filters</span>
        </button>

        {/* EXPORT BUTTON */}
        <button
          type="button"
          onClick={onExport}
          className="h-10 px-4 sm:px-5 rounded-xl bg-[#165DF5] hover:bg-[#1249C7] text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
        >
          <Download size={15} />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
}
