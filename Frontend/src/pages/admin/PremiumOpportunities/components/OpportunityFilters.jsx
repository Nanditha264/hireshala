import { memo } from "react";
import { Search, X } from "lucide-react";
import CustomFilterSelect from "../../../../components/admin/common/CustomFilterSelect";

const OpportunityFilters = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  typeFilter,
  setTypeFilter,
  statusOptions = ["Active", "Inactive"],
  typeOptions = ["Job", "Internship"],
  hasActiveFilters = false,
  onClearFilters,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 font-['Inter',sans-serif]">
      {/* Search Input */}
      <div className="relative min-w-[220px] sm:min-w-[260px]">
        <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search profile, ID, recruiter..."
          className="w-full h-9 pl-8 pr-3 rounded-lg border border-[#E2E8F0] hover:border-[#CBD5E1] bg-white text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none transition shadow-2xs focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
        />
      </div>

      {/* All Status Dropdown */}
      <div className="w-full sm:w-[130px]">
        <CustomFilterSelect
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          allLabel="All Status"
          allValue="All"
        />
      </div>

      {/* All Types Dropdown */}
      <div className="w-full sm:w-[130px]">
        <CustomFilterSelect
          value={typeFilter}
          onChange={setTypeFilter}
          options={typeOptions}
          allLabel="All Types"
          allValue="All"
        />
      </div>

      {/* Clear Filters Button */}
      {hasActiveFilters && onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2E8F0] bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-[#475569] transition cursor-pointer whitespace-nowrap"
        >
          <X className="w-3.5 h-3.5" />
          <span>Clear Filters</span>
        </button>
      )}
    </div>
  );
};

export default memo(OpportunityFilters);