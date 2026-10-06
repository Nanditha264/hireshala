import { ChevronDown, Search, Briefcase, Filter, X } from "lucide-react";

const ApplicationFilters = ({
  searchTerm = "",
  onSearchChange,
  status = "All",
  setStatus,
  filterType = "All",
  setFilterType,
}) => {
  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/80 p-3.5 sm:p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">
      {/* 1. Search Input */}
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange?.(e.target.value)}
          placeholder="Search by candidate name, role, email or skills..."
          className="w-full h-10 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200/90 rounded-lg pl-10 pr-9 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 font-medium"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => onSearchChange?.("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5 rounded-full hover:bg-slate-200/60"
            title="Clear search"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* 2. Dropdown Filters Container */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 shrink-0">
        <div className="relative flex-1 sm:flex-initial">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <Briefcase size={14} />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType?.(e.target.value)}
            className="w-full sm:w-auto appearance-none bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 text-slate-700 text-xs sm:text-sm font-medium rounded-lg pl-8.5 pr-8 py-2 transition-all cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="All">POSITION TYPE</option>
            <option value="Jobs">Software Developer</option>
            <option value="Internships">Digital Marketing Executive</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        {/* Opportunity Type Dropdown */}
        <div className="relative flex-1 sm:flex-initial">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <Briefcase size={14} />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType?.(e.target.value)}
            className="w-full sm:w-auto appearance-none bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 text-slate-700 text-xs sm:text-sm font-medium rounded-lg pl-8.5 pr-8 py-2 transition-all cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Opportunities</option>
            <option value="Jobs">Jobs</option>
            <option value="Internships">Internships</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Status Dropdown */}
        <div className="relative flex-1 sm:flex-initial">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            <Filter size={14} />
          </div>
          <select
            value={status || "All"}
            onChange={(e) => setStatus?.(e.target.value)}
            className="w-full sm:w-auto appearance-none bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 text-slate-700 text-xs sm:text-sm font-medium rounded-lg pl-8.5 pr-8 py-2 transition-all cursor-pointer focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Selected">Selected</option>
            <option value="Under Review">Under Review</option>
            <option value="Rejected">Rejected</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default ApplicationFilters;
