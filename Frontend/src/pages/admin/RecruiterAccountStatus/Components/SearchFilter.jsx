import React from 'react';
import { Search, ChevronDown } from 'lucide-react';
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
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs space-y-4 font-['Inter',sans-serif]">
      {/* Title & Subtitle */}
      <div>
        <h3 className="text-base font-semibold text-slate-900 tracking-tight">
          Recruiter Directory
        </h3>
        <p className="text-xs text-slate-500 font-normal mt-0.5">
          Use status tabs and filters to find the right account quickly.
        </p>
      </div>

      {/* Status Tabs (Pills with Badges) */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_TABS.map((tab) => {
          const count = statusCounts[tab.key] ?? 0;
          const isActive = statusFilter === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onStatusFilterChange(tab.key)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#005DF6] text-white shadow-xs font-medium'
                  : 'bg-white border border-slate-200/90 text-slate-700 hover:bg-slate-50 font-normal'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  isActive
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

      {/* Search Bar + Filters Row */}
      <div className="flex flex-col xl:flex-row items-stretch xl:items-center gap-2.5 pt-1">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[260px]">
          <Search
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search company, recruiter, unique ID, email or mobile..."
            className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200/90 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all"
          />
        </div>

        {/* Filter Dropdowns & Date Range */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          {/* Location Dropdown */}
          <div className="relative min-w-[125px] flex-1 sm:flex-none">
            <select
              value={locationFilter}
              onChange={(e) => onLocationFilterChange(e.target.value)}
              className="w-full appearance-none px-3 py-2 pr-7 text-xs bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer font-normal"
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
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Company Size Dropdown */}
          <div className="relative min-w-[130px] flex-1 sm:flex-none">
            <select
              value={sizeFilter}
              onChange={(e) => onSizeFilterChange(e.target.value)}
              className="w-full appearance-none px-3 py-2 pr-7 text-xs bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer font-normal"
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
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Creation Date Range Picker Popover */}
          <div className="shrink-0">
            <DateRangePickerPopover
              label="Creation Date"
              startDate={startDate}
              endDate={endDate}
              placeholder="Any creation date"
              referenceDate="2026-10-28"
              onChange={onDateRangeChange}
              onClear={onDateRangeClear}
            />
          </div>

          {/* Last Login Dropdown */}
          <div className="relative min-w-[115px] flex-1 sm:flex-none">
            <select
              value={lastLoginFilter}
              onChange={(e) => onLastLoginFilterChange(e.target.value)}
              className="w-full appearance-none px-3 py-2 pr-7 text-xs bg-white border border-slate-200/90 hover:border-slate-300 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer font-normal"
            >
              <option value="Any last login">Any last login</option>
              <option value="Today">Today</option>
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
              <option value="Never">Never</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={onReset}
            className="px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200/90 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Verification Workflow Notice */}
      <p className="text-[11px] text-slate-400 font-normal leading-relaxed pt-0.5">
        Verification workflow: a recruiter becomes eligible for review after completing their details and submitting their first job for approval. Approval makes the job eligible to go live.
      </p>
    </div>
  );
}