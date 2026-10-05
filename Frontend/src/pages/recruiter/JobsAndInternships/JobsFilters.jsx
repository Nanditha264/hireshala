import { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";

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
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">

      {/* Search Input */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search job or internship..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
        />
      </div>

      {/* Opportunities Filter Dropdown */}
      <div className="relative" ref={filterRef}>
        <button
          type="button"
          onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
          className="w-full sm:w-auto min-w-[200px] px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 flex items-center justify-between gap-3 shadow-sm hover:border-slate-300 focus:outline-none transition-all"
        >
          <span>
            {filterOptions.find((opt) => opt.value === selectedFilter)?.label ||
              "All Opportunities"}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform ${
              isFilterDropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isFilterDropdownOpen && (
          <div className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden">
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
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    isSelected
                      ? "bg-[#005DF6] text-white font-semibold"
                      : "text-slate-700 hover:bg-slate-50 font-normal"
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
