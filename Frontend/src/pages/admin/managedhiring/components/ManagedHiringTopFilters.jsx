import React, { memo } from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import {
  TIME_FILTER_OPTIONS,
  JOB_CATEGORY_OPTIONS,
} from "../data/mockManagedHiringData";

const ManagedHiringTopFilters = memo(function ManagedHiringTopFilters({
  timeFilter,
  setTimeFilter,
  selectedCategory,
  setSelectedCategory,
  selectedHr,
  setSelectedHr,
  hrAccounts = [],
  onResetFilters,
}) {
  return (
    <div className="flex items-center gap-2.5 flex-wrap">
      {/* Time Filter Select */}
      <div className="relative">
        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value)}
          className="appearance-none h-8.5 pl-3 pr-8 rounded-lg bg-white border border-slate-200/90 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 outline-none transition-all shadow-2xs cursor-pointer"
        >
          {TIME_FILTER_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      {/* Job Category Filter Select */}
      <div className="relative">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="appearance-none h-8.5 pl-3 pr-8 rounded-lg bg-white border border-slate-200/90 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 outline-none transition-all shadow-2xs cursor-pointer"
        >
          {JOB_CATEGORY_OPTIONS.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      {/* HR Accounts Filter Select */}
      <div className="relative">
        <select
          value={selectedHr}
          onChange={(e) => setSelectedHr(e.target.value)}
          className="appearance-none h-8.5 pl-3 pr-8 rounded-lg bg-white border border-slate-200/90 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 outline-none transition-all shadow-2xs cursor-pointer"
        >
          <option value="All">All HR accounts</option>
          {hrAccounts.map((hr) => (
            <option key={hr.id} value={hr.name}>
              {hr.name} ({hr.hrId})
            </option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>

      {/* Reset filters button */}
      <button
        type="button"
        onClick={onResetFilters}
        className="h-8.5 inline-flex items-center gap-1.5 px-3 bg-white border border-slate-200/90 hover:bg-slate-50 hover:border-slate-300 rounded-lg text-xs font-normal text-slate-600 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
      >
        <RotateCcw className="w-3 h-3 text-slate-400" />
        <span>Reset filters</span>
      </button>
    </div>
  );
});

export default ManagedHiringTopFilters;
