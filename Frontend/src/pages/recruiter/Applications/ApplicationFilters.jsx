import { ChevronDown } from "lucide-react";

const ApplicationFilters = ({
  status,
  setStatus,
  filterType = "All",
  setFilterType,
}) => {
  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-4 shadow-sm">
      <div className="flex flex-wrap lg:flex-nowrap items-center gap-4 sm:gap-6">
        {/* 1. OPPORTUNITY FILTER */}
        <div className="flex items-center gap-2.5 min-w-[220px] flex-1 sm:flex-none">
          <label className="text-sm font-medium text-slate-700 whitespace-nowrap">
            Opportunity
          </label>
          <div className="relative flex-1">
            <select
              value={filterType}
              onChange={(e) => setFilterType?.(e.target.value)}
              className="w-full h-10 appearance-none bg-white border border-slate-200 rounded-xl px-3.5 pr-8 text-sm font-medium text-slate-800 outline-none focus:border-blue-500 transition-all cursor-pointer"
            >
              <option value="All">All Opportunities</option>
              <option value="Jobs">Jobs</option>
              <option value="Internships">Internships</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          </div>
        </div>

        {/* 2. STATUS FILTER */}
        <div className="flex items-center gap-2.5 min-w-[220px] flex-1 sm:flex-none">
          <label className="text-sm font-medium text-slate-700 whitespace-nowrap">
            Status
          </label>
          <div className="relative flex-1">
            <select
              value={status || "All"}
              onChange={(e) => setStatus?.(e.target.value)}
              className="w-full h-10 appearance-none bg-white border border-slate-200 rounded-xl px-3.5 pr-8 text-sm font-medium text-slate-800 outline-none focus:border-blue-500 transition-all cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Selected">Selected</option>
              <option value="Under Review">Under Review</option>
              <option value="Rejected">Rejected</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationFilters;
