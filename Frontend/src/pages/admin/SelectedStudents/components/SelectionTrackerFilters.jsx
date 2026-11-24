import { useRef } from "react";
import { AdminSelect, ExportButton } from "../../../../components/admin/common";
import {
  COMPANY_OPTIONS,
  LOCATION_OPTIONS,
  WORK_MODE_OPTIONS,
  JOINING_STATUS_OPTIONS,
  RECRUITER_OPTIONS,
} from "../data/mockSelectionData";

export default function SelectionTrackerFilters({
  activeTabTitle,
  recordsCount,
  uniqueCount,
  filters,
  onFilterChange,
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
      console.debug("Date picker unavailable:", err);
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

        <ExportButton
          onClick={onExportFiltered}
          label="Export filtered"
        />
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
          <AdminSelect
            id="filter-company"
            label="Company"
            value={filters.company}
            onChange={(val) => onFilterChange("company", val)}
            options={COMPANY_OPTIONS}
          />

          {/* Location */}
          <AdminSelect
            id="filter-location"
            label="Location"
            value={filters.location}
            onChange={(val) => onFilterChange("location", val)}
            options={LOCATION_OPTIONS}
          />

          {/* Work mode */}
          <AdminSelect
            id="filter-workmode"
            label="Work mode"
            value={filters.workMode}
            onChange={(val) => onFilterChange("workMode", val)}
            options={WORK_MODE_OPTIONS}
          />

          {/* Joining status */}
          <AdminSelect
            id="filter-joining-status"
            label="Joining status"
            value={filters.joiningStatus}
            onChange={(val) => onFilterChange("joiningStatus", val)}
            options={JOINING_STATUS_OPTIONS}
          />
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

          {/* Recruiter */}
          <AdminSelect
            id="filter-recruiter"
            label="Recruiter"
            value={filters.recruiter}
            onChange={(val) => onFilterChange("recruiter", val)}
            options={RECRUITER_OPTIONS}
          />
        </div>
      </div>
    </div>
  );
}
