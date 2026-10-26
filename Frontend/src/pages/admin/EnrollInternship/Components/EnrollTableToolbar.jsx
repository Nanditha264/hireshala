import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Download, RotateCcw } from "lucide-react";
import DateRangePicker from "../../../../components/Common_ui/DateRangePicker/DateRangePicker";

export default function EnrollTableToolbar({
  search = "",
  onSearchChange,
  startDate = "",
  endDate = "",
  onDateChange,
  timeCycle = "Oldest",
  onTimeCycleChange,
  onExport,
  onReset,
}) {
  const [isTimeCycleOpen, setIsTimeCycleOpen] = useState(false);
  const timeCycleRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (timeCycleRef.current && !timeCycleRef.current.contains(e.target)) {
        setIsTimeCycleOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const timeCycleOptions = ["Newest", "Oldest"];

  return (
    <div className="flex flex-col lg:flex-row items-stretch lg:items-end justify-between gap-3 sm:gap-4 mb-6">
      {/* SEARCH INPUT */}
      <div className="flex-1 min-w-[260px] max-w-xl">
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

      {/* RIGHT CONTROLS: ENROLLMENT DATE, TIME CYCLE, EXPORT */}
      <div className="flex flex-wrap items-end gap-2.5 sm:gap-3">
        {/* ENROLLMENT DATE CALENDAR PICKER */}
        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onDateChange={onDateChange}
          label="Enrollment Date"
          popoverTitle="Filter by Enrollment Date"
          align="right"
        />

        {/* TIME CYCLE DROPDOWN */}
        <div className="relative" ref={timeCycleRef}>
          <label className="block text-[11px] font-medium text-[#475569] mb-1">
            Time Cycle
          </label>
          <button
            type="button"
            onClick={() => setIsTimeCycleOpen((prev) => !prev)}
            className="h-10 px-3 min-w-[130px] rounded-xl border border-[#DCE3EC] bg-white text-xs text-[#334155] font-medium flex items-center justify-between gap-2 shadow-2xs hover:border-[#94A3B8] transition-all cursor-pointer"
          >
            <span>{timeCycle}</span>
            <ChevronDown
              size={14}
              className={`text-[#64748B] transition-transform ${isTimeCycleOpen ? "rotate-180 text-[#165DF5]" : ""}`}
            />
          </button>

          {isTimeCycleOpen && (
            <div className="absolute right-0 top-full mt-1.5 z-40 bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1 w-44 overflow-hidden">
              {timeCycleOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onTimeCycleChange(opt);
                    setIsTimeCycleOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors ${
                    timeCycle === opt
                      ? "bg-blue-50 text-[#165DF5] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RESET BUTTON */}
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="h-10 px-3 rounded-xl border border-[#DCE3EC] text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50 text-xs font-medium flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
            title="Reset Filters"
          >
            <RotateCcw size={13} />
          </button>
        )}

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
