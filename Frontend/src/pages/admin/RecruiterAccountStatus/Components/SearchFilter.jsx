import React from 'react';
import { Search, ChevronDown, X, RotateCcw, Info } from 'lucide-react';
import DateRangePickerPopover from '../../../../components/admin/common/DateRangePickerPopover';

const STATUS_TABS = [
  { key: 'All', label: 'All' },
  { key: 'Incomplete profiles', label: 'Incomplete profiles' },
  { key: 'Pending verification', label: 'Pending verification' },
  { key: 'Verified', label: 'Verified' },
  { key: 'Rejected', label: 'Rejected' },
  { key: 'Blacklist', label: 'Blacklist' },
];

export default function SearchFilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  statusCounts = {},
  locationFilter,
  onLocationFilterChange,
  sizeFilter,
  onSizeFilterChange,
  startDate,
  endDate,
  onDateRangeChange,
  onDateRangeClear,
  lastLoginFilter,
  onLastLoginFilterChange,
  onReset,
  locations = [],
  companySizes = [],
}) {
  const hasActiveFilters = Boolean(
    search.trim() ||
    statusFilter !== 'All' ||
    locationFilter !== 'All locations' ||
    sizeFilter !== 'All company sizes' ||
    startDate ||
    endDate ||
    lastLoginFilter !== 'Any last login'
  );

  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-2xs overflow-visible font-['Inter',sans-serif] relative z-20">
      {/* 1. Header Bar: Title, Subtitle, & Total Badge */}
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-t-2xl">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-base font-semibold text-slate-900 tracking-tight">
              Recruiter Directory
            </h3>

          </div>
          <p className="text-xs text-slate-500 font-normal mt-0.5">
            Use status tabs and filters to find the right account quickly.
          </p>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/70 border border-rose-200/70 rounded-lg transition-colors cursor-pointer self-start sm:self-auto font-medium"
            title="Reset all active filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      {/* 2. Status Tabs Bar (Horizontal Pill Navigation with Badges) */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-100 bg-[#FAFBFD] overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-2 min-w-max">
          {STATUS_TABS.map((tab) => {
            const count = statusCounts[tab.key] ?? 0;
            const isActive = statusFilter === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onStatusFilterChange(tab.key)}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer select-none shrink-0 ${isActive
                  ? 'bg-[#005DF6] text-white shadow-xs font-medium'
                  : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 hover:border-slate-300 font-normal'
                  }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${isActive
                    ? 'bg-white/20 text-white font-medium'
                    : 'bg-slate-100 text-slate-500 font-normal'
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Structured Filter Controls (Row 1: Search + Reset | Row 2: 4-Column Balanced Filters - Zero Overlap) */}
      <div className="p-4 sm:p-5 space-y-3.5">
        {/* Row 1: Search Bar (Flex-1) + Reset Button */}
        <div className="flex items-end gap-2.5 sm:gap-3">
          {/* Search Bar */}
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
              Search Recruiter Directory
            </label>
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by company, recruiter name, unique ID, email, mobile, or location..."
                className="w-full h-10 pl-9 pr-9 text-xs bg-white border border-slate-200/90 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all shadow-2xs font-normal"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
                  title="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Reset Action Button (Aligned with Search bar, immune to any popover) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onReset}
              className={`h-10 px-4 text-xs rounded-xl transition-all cursor-pointer font-normal border inline-flex items-center justify-center gap-1.5 shadow-2xs ${
                hasActiveFilters
                  ? 'bg-blue-50/80 text-[#005DF6] border-[#005DF6]/40 hover:bg-blue-100/80 font-medium'
                  : 'text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border-slate-200/90'
              }`}
              title="Reset all filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Row 2: 4 Clean Filter Dropdowns (Balanced 4-column grid, zero overlap) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* 1. Location Filter */}
          <div>
            <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
              Location
            </label>
            <div className="relative">
              <select
                value={locationFilter}
                onChange={(e) => onLocationFilterChange(e.target.value)}
                className={`w-full appearance-none h-10 pl-3 pr-8 text-xs border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer shadow-2xs ${
                  locationFilter !== 'All locations'
                    ? 'bg-blue-50/70 border-[#005DF6]/40 text-[#005DF6] font-medium'
                    : 'bg-white border-slate-200/90 text-slate-700 hover:border-slate-300 font-normal'
                }`}
              >
                <option value="All locations">All locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                  locationFilter !== 'All locations' ? 'text-[#005DF6]' : 'text-slate-400'
                }`}
              />
            </div>
          </div>

          {/* 2. Company Size Filter */}
          <div>
            <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
              Company Size
            </label>
            <div className="relative">
              <select
                value={sizeFilter}
                onChange={(e) => onSizeFilterChange(e.target.value)}
                className={`w-full appearance-none h-10 pl-3 pr-8 text-xs border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer shadow-2xs ${
                  sizeFilter !== 'All company sizes'
                    ? 'bg-blue-50/70 border-[#005DF6]/40 text-[#005DF6] font-medium'
                    : 'bg-white border-slate-200/90 text-slate-700 hover:border-slate-300 font-normal'
                }`}
              >
                <option value="All company sizes">All company sizes</option>
                {companySizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                  sizeFilter !== 'All company sizes' ? 'text-[#005DF6]' : 'text-slate-400'
                }`}
              />
            </div>
          </div>

          {/* 3. Last Login Filter */}
          <div>
            <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
              Last Login
            </label>
            <div className="relative">
              <select
                value={lastLoginFilter}
                onChange={(e) => onLastLoginFilterChange(e.target.value)}
                className={`w-full appearance-none h-10 pl-3 pr-8 text-xs border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer shadow-2xs ${
                  lastLoginFilter !== 'Any last login'
                    ? 'bg-blue-50/70 border-[#005DF6]/40 text-[#005DF6] font-medium'
                    : 'bg-white border-slate-200/90 text-slate-700 hover:border-slate-300 font-normal'
                }`}
              >
                <option value="Any last login">Any last login</option>
                <option value="Today">Today</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
                <option value="Never">Never</option>
              </select>
              <ChevronDown
                size={14}
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                  lastLoginFilter !== 'Any last login' ? 'text-[#005DF6]' : 'text-slate-400'
                }`}
              />
            </div>
          </div>

          {/* 4. Creation Date Range Picker (Opens downward over the table, no overlap) */}
          <div>
            <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
              Creation Date
            </label>
            <DateRangePickerPopover
              label=""
              startDate={startDate}
              endDate={endDate}
              placeholder="Any creation date"
              referenceDate="2026-10-28"
              onChange={onDateRangeChange}
              onClear={onDateRangeClear}
              placement="bottom"
              align="right"
              className="w-full"
            />
          </div>
        </div>

        {/* Verification Workflow Notice */}
        <div className="pt-1.5">
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-500 text-xs">
            <Info className="w-4 h-4 text-[#005DF6] shrink-0 mt-0.5" />
            <p className="leading-relaxed text-[11px] font-normal text-slate-500">
              <strong className="font-medium text-slate-700">Verification workflow:</strong> A recruiter becomes eligible for review after completing their details and submitting their first job for approval. Approval makes the job eligible to go live.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}