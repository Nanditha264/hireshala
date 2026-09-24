import { useState } from "react";
import { Search, ChevronDown, Check } from "lucide-react";

const DEFAULT_STATUS_OPTIONS = [
  "All",
  "New",
  "Interview Scheduled",
  "Shortlisted",
  "Under Review",
  "Rejected",
];

const statusColorMap = {
  New: "text-[#4C46FF]",
  "Interview Scheduled": "text-[#F15A24]",
  Shortlisted: "text-[#00A651]",
  "Under Review": "text-[#475569]",
  Rejected: "text-[#DC2626]",
  All: "text-[#475569]",
  ALL: "text-[#475569]",
};

const filterTypeOptions = ["All", "Internships", "Jobs"];

const CandidateFilters = ({
  search,
  setSearch,
  status,
  setStatus,
  filterType = "All",
  setFilterType,
  statusOptions = DEFAULT_STATUS_OPTIONS,
}) => {
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const cleanedStatusOptions = (statusOptions || DEFAULT_STATUS_OPTIONS).filter(
    (opt) => opt.toLowerCase() !== "status"
  );

  return (
    <div className="relative z-[40] flex w-full flex-col gap-3 overflow-visible lg:flex-row lg:items-center lg:gap-4">
      {/* SEARCH INPUT */}
      <div className="relative w-full lg:flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#94A3B8]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name, role, status or action..."
          className="h-10 w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-3 text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:border-[#1748E8]"
        />
      </div>

      {/* FILTER + STATUS CONTAINER */}
      <div className="relative z-[30] flex w-full gap-3 overflow-visible lg:w-[21rem] lg:shrink-0">
        {/* 1. Filter Button & Dropdownx Container */}
        <div className="relative z-[35] w-1/2 min-w-0 overflow-visible">
          <button
            type="button"
            onClick={() => {
              setIsFilterOpen((prev) => !prev);
              setIsStatusOpen(false);
            }}
            className="flex h-10 w-full items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm text-[#475569] shadow-sm"
          >
            <span className="truncate">
              {filterType === "All" ? "Filter" : filterType}
            </span>
            <ChevronDown
              className={`size-4 shrink-0 text-[#64748B] transition-transform duration-200 ${
                isFilterOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Filter Dropdown */}
          {isFilterOpen && (
            <div className="absolute left-0 top-[calc(100%+0.25rem)] z-[50] w-[180px] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white py-2 shadow-[0_10px_25px_rgba(15,23,42,0.12)]">
              {filterTypeOptions.map((option) => {
                const isSelected = filterType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setFilterType?.(option);
                      setIsFilterOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium transition-colors hover:bg-[#F8FAFC] ${
                      isSelected ? "text-[#1748E8]" : "text-[#334155]"
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && <Check className="size-4 text-[#1748E8]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. Status Dropdown Container */}
        <div className="relative z-[35] w-1/2 min-w-0 overflow-visible">
          <button
            type="button"
            onClick={() => {
              setIsStatusOpen((prev) => !prev);
              setIsFilterOpen(false);
            }}
            className="flex h-10 w-full items-center justify-between rounded-lg border border-[#E2E8F0] bg-white px-4 text-sm text-[#475569] shadow-sm"
          >
            <span className="truncate">
              {!status || status === "All" ? "Status" : status}
            </span>
            <ChevronDown
              className={`size-4 shrink-0 text-[#64748B] transition-transform duration-200 ${
                isStatusOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isStatusOpen && (
            <div className="absolute right-0 top-[calc(100%+0.25rem)] z-[50] w-[220px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-lg">
              <div className="py-2">
                {cleanedStatusOptions.map((statusOption) => (
                  <button
                    key={statusOption}
                    type="button"
                    onClick={() => {
                      setStatus(statusOption === "ALL" ? "All" : statusOption);
                      setIsStatusOpen(false);
                    }}
                    className={`block w-full px-4 py-2.5 text-left text-sm whitespace-nowrap transition-colors hover:bg-[#F8FAFC] ${
                      statusColorMap[statusOption] || "text-[#475569]"
                    }`}
                  >
                    {statusOption === "ALL" ? "All" : statusOption}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateFilters;