import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, RotateCcw, RefreshCw, X } from "lucide-react";
import DateRangePickerPopover from "../../../../components/admin/common/DateRangePickerPopover";
import ExportButton from "../../../../components/admin/common/ExportButton";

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
  onRefresh,
  isRefreshing = false,
}) {
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const statusDropdownRef = useRef(null);

  // Close status dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(e.target)) {
        setIsStatusOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 mb-5 font-['Inter',sans-serif]">
      {/* LEFT: SEARCH BAR */}
      <div className="flex-1 min-w-[240px] max-w-full lg:max-w-md">
        <div className="relative flex items-center h-9 w-full bg-white border border-slate-200/90 rounded-xl shadow-2xs focus-within:ring-2 focus-within:ring-[#005DF6]/15 focus-within:border-[#005DF6] transition-all">
          <Search className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-3 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, unique ID, email ID or mobile no..."
            className="w-full h-full bg-transparent border-none outline-none pl-2.5 pr-8 text-xs text-slate-700 placeholder-slate-400 font-normal"
          />
          {search ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* RIGHT: FILTERS, DATES, RESET, EXPORT */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
        {/* ENROLLMENT DATE PICKER */}
        <div className="w-[170px] sm:w-[195px]">
          <DateRangePickerPopover
            label="Enrollment Date"
            placeholder="Enrollment Date"
            startDate={enrollmentStartDate}
            endDate={enrollmentEndDate}
            onChange={({ startDate, endDate }) => onEnrollmentDateChange(startDate, endDate)}
            onClear={() => onEnrollmentDateChange("", "")}
            className="w-full"
          />
        </div>

        {/* EXPIRY DATE PICKER */}
        <div className="w-[170px] sm:w-[195px]">
          <DateRangePickerPopover
            label="Expiry Date"
            placeholder="Expiry Date"
            startDate={expiryStartDate}
            endDate={expiryEndDate}
            onChange={({ startDate, endDate }) => onExpiryDateChange(startDate, endDate)}
            onClear={() => onExpiryDateChange("", "")}
            className="w-full"
          />
        </div>

        {/* STATUS DROPDOWN */}
        <div className="relative" ref={statusDropdownRef}>
          <button
            type="button"
            onClick={() => setIsStatusOpen((prev) => !prev)}
            className="h-9 px-3 min-w-[120px] rounded-xl border border-slate-200/90 bg-white text-xs text-slate-600 font-normal flex items-center justify-between gap-2 shadow-2xs hover:border-slate-300 transition-all cursor-pointer"
          >
            <span className="truncate">{statusFilter === "All Status" ? "All Status" : statusFilter}</span>
            <ChevronDown
              size={13}
              className={`text-slate-400 transition-transform ${isStatusOpen ? "rotate-180 text-[#005DF6]" : ""}`}
            />
          </button>

          {isStatusOpen && (
            <div className="absolute right-0 top-full mt-1.5 z-40 bg-white border border-slate-200/90 rounded-xl shadow-lg py-1 w-36 overflow-hidden">
              {["All Status", "Active", "Expired"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    onStatusChange(st);
                    setIsStatusOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-1.5 text-xs transition-colors ${
                    statusFilter === st
                      ? "bg-blue-50 text-[#005DF6] font-medium"
                      : "text-slate-600 hover:bg-slate-50 font-normal"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RESET BUTTON */}
        <button
          type="button"
          onClick={onResetFilters}
          className="h-9 px-3 rounded-xl border border-slate-200/90 hover:bg-slate-50 text-slate-600 text-xs font-normal flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
          title="Reset Filters"
        >
          <RotateCcw size={13} className="text-slate-400" />
          <span>Reset</span>
        </button>

        {/* REFRESH BUTTON */}
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Refresh enrollments"
            title="Refresh enrollments"
            className="h-9 w-9 rounded-xl border border-slate-200/90 hover:bg-slate-50 text-slate-500 flex items-center justify-center shadow-2xs transition-colors cursor-pointer disabled:cursor-wait"
          >
            <RefreshCw size={13} className={isRefreshing ? "animate-spin" : ""} />
          </button>
        )}

        {/* EXPORT BUTTON */}
        <ExportButton
          onClick={onExport}
          label="Export"
          variant="primary"
        />
      </div>
    </div>
  );
}
