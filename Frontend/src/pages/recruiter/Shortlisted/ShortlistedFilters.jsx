import { ChevronDown } from "lucide-react";

const ShortlistedFilters = ({
  opportunityType = "All",
  onOpportunityChange,
  position = "All",
  onPositionChange,
  positionOptions = [],
}) => {
  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm flex flex-wrap items-center gap-4 sm:gap-6">
      {/* Opportunity Type Dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Opportunity
        </span>
        <div className="relative">
          <select
            value={opportunityType}
            onChange={(e) => onOpportunityChange?.(e.target.value)}
            className="appearance-none bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold rounded-xl pl-3.5 pr-8 py-2 hover:bg-slate-100 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="All">All Opportunities</option>
            <option value="Jobs">Jobs</option>
            <option value="Internships">Internships</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Position Dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Position
        </span>
        <div className="relative">
          <select
            value={position}
            onChange={(e) => onPositionChange?.(e.target.value)}
            className="appearance-none bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold rounded-xl pl-3.5 pr-8 py-2 hover:bg-slate-100 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="All">All Positions</option>
            {positionOptions.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default ShortlistedFilters;
