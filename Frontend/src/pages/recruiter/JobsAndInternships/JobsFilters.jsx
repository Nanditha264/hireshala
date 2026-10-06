import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Filter, X } from "lucide-react";

const filterOptions = [
  { value: "All", label: "All Opportunities" },
  { value: "Jobs", label: "Jobs" },
  { value: "Internships", label: "Internships" },
  { value: "Active", label: "Active" },
  { value: "Closed", label: "Closed" },
];

const JobsFilters = ({
  searchTerm,
  onSearchChange,
  selectedFilter,
  onFilterChange,
}) => {
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const filterRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setIsFilterDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search opportunity title, department, location..."
          className="w-full h-10 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200/90 rounded-xl pl-10 pr-9 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 font-medium"
        />
        {searchTerm && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5 rounded-full hover:bg-slate-200/60"
            title="Clear search"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {/* Opportunities Filter Dropdown */}
      <div className="relative shrink-0" ref={filterRef}>
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
          <Filter size={14} />
        </div>
        <button
          type="button"
          onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
          className="w-full sm:w-auto min-w-[200px] h-10 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 rounded-xl pl-9 pr-8 text-xs sm:text-sm font-semibold text-slate-700 flex items-center justify-between gap-3 cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <span>
            {filterOptions.find((opt) => opt.value === selectedFilter)?.label ||
              "All Opportunities"}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform ${
              isFilterDropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isFilterDropdownOpen && (
          <div className="absolute right-0 top-full mt-1.5 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden">
            {filterOptions.map((opt) => {
              const isSelected = selectedFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onFilterChange(opt.value);
                    setIsFilterDropdownOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-blue-50 text-[#003996] font-bold"
                      : "text-slate-700 hover:bg-slate-50 font-medium"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsFilters;
