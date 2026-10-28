import React, { useRef } from "react";
import { Download, ChevronDown } from "lucide-react";
import {
  COMPANY_OPTIONS,
  LOCATION_OPTIONS,
  WORK_MODE_OPTIONS,
  JOINING_STATUS_OPTIONS,
  COMPENSATION_TYPE_OPTIONS,
  RECRUITER_OPTIONS,
} from "../data/mockSelectionData";

export default function SelectionTrackerFilters({
  activeTabTitle,
  recordsCount,
  uniqueCount,
  filters,
  onFilterChange,
  onApplyFilters,
  onExportFiltered,
}) {
  const dateFromRef = useRef(null);
  const dateToRef = useRef(null);

  const openCalendar = (ref) => {
    try {
      if (ref.current) {
        if (typeof ref.current.showPicker === "function") {
          ref.current.showPicker();
        } else {
          ref.current.focus();
        }
      }
    } catch (err) {
      ref.current?.focus();
    }
  };
  return (
    <div className="p-6 border-b border-slate-100 space-y-5">
      {/* Top Header of Table section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            {activeTabTitle}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {recordsCount} selection records · {uniqueCount} unique students
          </p>
        </div>

        <button
          type="button"
          id="btn-export-filtered"
          onClick={onExportFiltered}
          className="h-8.5 px-3.5 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>Export filtered</span>
        </button>
      </div>

      {/* Filter Controls Grid */}
      <div className="space-y-4">
        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
          {/* Search */}
          <div>
            <label
              htmlFor="filter-search"
              className="block text-xs font-semibold text-slate-700 mb-1 select-none"
            >
              Search
            </label>
            <input
              id="filter-search"
              type="text"
              placeholder="Student, ID, mobile, email, company..."
              value={filters.search}
              onChange={(e) => onFilterChange("search", e.target.value)}
              className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 text-xs text-slate-800 placeholder:text-slate-400 outline-none transition-all"
            />
          </div>

          {/* Company */}
          <div>
            <label
              htmlFor="filter-company"
              className="block text-xs font-semibold text-slate-700 mb-1 select-none"
            >
              Company
            </label>
            <div className="relative">
              <select
                id="filter-company"
                value={filters.company}
                onChange={(e) => onFilterChange("company", e.target.value)}
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 pr-8 text-xs text-slate-800 outline-none transition-all appearance-none cursor-pointer"
              >
                {COMPANY_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Location */}
          <div>
            <label
              htmlFor="filter-location"
              className="block text-xs font-semibold text-slate-700 mb-1 select-none"
            >
              Location
            </label>
            <div className="relative">
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) => onFilterChange("location", e.target.value)}
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 pr-8 text-xs text-slate-800 outline-none transition-all appearance-none cursor-pointer"
              >
                {LOCATION_OPTIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Work mode */}
          <div>
            <label
              htmlFor="filter-workmode"
              className="block text-xs font-semibold text-slate-700 mb-1 select-none"
            >
              Work mode
            </label>
            <div className="relative">
              <select
                id="filter-workmode"
                value={filters.workMode}
                onChange={(e) => onFilterChange("workMode", e.target.value)}
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 pr-8 text-xs text-slate-800 outline-none transition-all appearance-none cursor-pointer"
              >
                {WORK_MODE_OPTIONS.map((wm) => (
                  <option key={wm} value={wm}>
                    {wm}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Joining status */}
          <div>
            <label
              htmlFor="filter-joining-status"
              className="block text-xs font-semibold text-slate-700 mb-1 select-none"
            >
              Joining status
            </label>
            <div className="relative">
              <select
                id="filter-joining-status"
                value={filters.joiningStatus}
                onChange={(e) => onFilterChange("joiningStatus", e.target.value)}
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 pr-8 text-xs text-slate-800 outline-none transition-all appearance-none cursor-pointer"
              >
                {JOINING_STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
          {/* Selection date from */}
          <div>
            <label
              htmlFor="filter-date-from"
              onClick={() => openCalendar(dateFromRef)}
              className="block text-xs font-semibold text-slate-700 mb-1 select-none cursor-pointer"
            >
              Selection date from
            </label>
            <div
              onClick={() => openCalendar(dateFromRef)}
              className="relative cursor-pointer"
            >
              <input
                ref={dateFromRef}
                id="filter-date-from"
                type="date"
                value={filters.dateFrom}
                onClick={(e) => {
                  e.stopPropagation();
                  openCalendar(dateFromRef);
                }}
                onChange={(e) => onFilterChange("dateFrom", e.target.value)}
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 text-xs text-slate-800 outline-none transition-all cursor-pointer"
              />
            </div>
          </div>

          {/* Selection date to */}
          <div>
            <label
              htmlFor="filter-date-to"
              onClick={() => openCalendar(dateToRef)}
              className="block text-xs font-semibold text-slate-700 mb-1 select-none cursor-pointer"
            >
              Selection date to
            </label>
            <div
              onClick={() => openCalendar(dateToRef)}
              className="relative cursor-pointer"
            >
              <input
                ref={dateToRef}
                id="filter-date-to"
                type="date"
                value={filters.dateTo}
                onClick={(e) => {
                  e.stopPropagation();
                  openCalendar(dateToRef);
                }}
                onChange={(e) => onFilterChange("dateTo", e.target.value)}
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 text-xs text-slate-800 outline-none transition-all cursor-pointer"
              />
            </div>
          </div>

          {/* Compensation type */}
          <div>
            <label
              htmlFor="filter-compensation-type"
              className="block text-xs font-semibold text-slate-700 mb-1 select-none"
            >
              Compensation type
            </label>
            <div className="relative">
              <select
                id="filter-compensation-type"
                value={filters.compensationType}
                onChange={(e) =>
                  onFilterChange("compensationType", e.target.value)
                }
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 pr-8 text-xs text-slate-800 outline-none transition-all appearance-none cursor-pointer"
              >
                {COMPENSATION_TYPE_OPTIONS.map((ct) => (
                  <option key={ct} value={ct}>
                    {ct}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Recruiter */}
          <div>
            <label
              htmlFor="filter-recruiter"
              className="block text-xs font-semibold text-slate-700 mb-1 select-none"
            >
              Recruiter
            </label>
            <div className="relative">
              <select
                id="filter-recruiter"
                value={filters.recruiter}
                onChange={(e) => onFilterChange("recruiter", e.target.value)}
                className="w-full h-10 bg-white border border-slate-200 hover:border-slate-300 focus:border-[#0D6EFD] focus:ring-2 focus:ring-[#0D6EFD]/20 rounded-xl px-3 pr-8 text-xs text-slate-800 outline-none transition-all appearance-none cursor-pointer"
              >
                {RECRUITER_OPTIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Apply filters Button */}
          <div>
            <button
              type="button"
              id="btn-apply-filters"
              onClick={onApplyFilters}
              className="w-full h-10 bg-[#0D6EFD] hover:bg-blue-600 text-white text-xs font-semibold rounded-xl flex items-center justify-center transition-all shadow-sm hover:shadow cursor-pointer"
            >
              Apply filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
