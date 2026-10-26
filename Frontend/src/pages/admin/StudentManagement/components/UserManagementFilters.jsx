import React, { memo, useState, useRef, useEffect, useMemo } from "react";
import {
  Search,
  RotateCcw,
  ChevronDown,
  Check,
  X,
  Download,
  SlidersHorizontal,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import { MOCK_USERS_DATA } from "../data/userManagementMockData";
import EnquiryDatePicker from "../../../../components/admin/enquiry/EnquiryDatePicker";

/**
 * Clean, modern FilterSelect Dropdown matching screenshot
 */
export const FilterSelect = memo(function FilterSelect({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select...",
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Filter options when search is active
  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return options;
    const lower = searchTerm.toLowerCase().trim();
    return options.filter((opt) => opt.toLowerCase().includes(lower));
  }, [options, searchTerm]);

  // Show search input if options >= 7
  const showSearch = options.length >= 7;

  const isSelected = Boolean(value && value !== "");

  return (
    <div
      ref={dropdownRef}
      className={`flex flex-col min-w-0 relative ${isOpen ? "z-30" : "z-10"
        } ${className}`}
    >
      {/* Label */}
      {label && (
        <label className="text-xs font-semibold text-slate-700 mb-1.5 truncate select-none">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`w-full h-10 px-3.5 rounded-xl border text-left text-xs sm:text-[13px] flex items-center justify-between gap-1.5 transition-all cursor-pointer shadow-2xs select-none ${isOpen
            ? "bg-white border-[#0A58D0] ring-2 ring-[#0A58D0]/10 text-slate-900"
            : isSelected
              ? "bg-blue-50/50 border-[#0A58D0] text-[#0A58D0] font-semibold"
              : "bg-white border-slate-200 hover:border-slate-300 text-slate-700 font-normal"
            }`}
        >
          <span
            className={`truncate ${isSelected ? "text-slate-900 font-semibold" : "text-[#94A3B8]"
              }`}
          >
            {value || placeholder}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            {isSelected && (
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange("");
                  setIsOpen(false);
                }}
                className="w-4 h-4 rounded-full hover:bg-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
                title="Clear"
              >
                <X className="w-3 h-3" />
              </span>
            )}
            <ChevronDown
              className={`w-4 h-4 text-[#94A3B8] transition-transform duration-200 ${isOpen ? "rotate-180 text-[#0A58D0]" : ""
                }`}
            />
          </div>
        </button>

        {/* Dropdown Menu Popup */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150 min-w-[180px]">
            {/* Search Input for long lists */}
            {showSearch && (
              <div className="px-2 pb-1.5 pt-0.5 border-b border-slate-100">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-700 placeholder-slate-400 outline-hidden focus:bg-white focus:border-[#0A58D0] transition-colors"
                    autoFocus
                  />
                </div>
              </div>
            )}

            {/* Options List */}
            <div className="max-h-52 overflow-y-auto py-1 scrollbar-thin">
              {/* Reset to "All" option */}
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                  setSearchTerm("");
                }}
                className={`w-full px-3.5 py-2 text-left text-xs sm:text-[13px] flex items-center justify-between transition-colors cursor-pointer ${!value
                  ? "bg-blue-50/70 text-[#0A58D0] font-bold"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800 font-medium"
                  }`}
              >
                <span>{placeholder}</span>
                {!value && <Check className="w-3.5 h-3.5 text-[#0A58D0]" />}
              </button>

              {filteredOptions.length === 0 ? (
                <div className="px-3.5 py-3 text-center text-xs text-slate-400">
                  No matching options
                </div>
              ) : (
                filteredOptions.map((opt) => {
                  const isOptSelected = value === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        onChange(opt);
                        setIsOpen(false);
                        setSearchTerm("");
                      }}
                      className={`w-full px-3.5 py-2 text-left text-xs sm:text-[13px] flex items-center justify-between transition-colors cursor-pointer ${isOptSelected
                        ? "bg-blue-50/70 text-[#0A58D0] font-bold"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium"
                        }`}
                    >
                      <span className="truncate">{opt}</span>
                      {isOptSelected && (
                        <Check className="w-3.5 h-3.5 text-[#0A58D0] shrink-0" />
                      )}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
});

const UserManagementFilters = memo(function UserManagementFilters({
  searchQuery,
  onSearchChange,
  filters,
  onFilterChange,
  onResetFilters,
  tableData = [],
  fromDate = "",
  onFromDateChange,
  toDate = "",
  onToDateChange,
  onResetAll,
  onExport,
}) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const exportMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target)) {
        setShowExportMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Dynamically extract unique values from actual table data
  const dynamicOptions = useMemo(() => {
    const data =
      Array.isArray(tableData) && tableData.length > 0
        ? tableData
        : MOCK_USERS_DATA;

    const getUnique = (field, isNumeric = false) => {
      const set = new Set();
      data.forEach((row) => {
        const val = row[field];
        if (val !== undefined && val !== null && String(val).trim() !== "") {
          set.add(String(val).trim());
        }
      });
      const arr = Array.from(set);
      return isNumeric
        ? arr.sort((a, b) => Number(b) - Number(a))
        : arr.sort((a, b) => a.localeCompare(b));
    };

    const getPercentRanges = (field) => {
      const hasAbove60 = data.some((r) => parseFloat(r[field]) >= 60);
      const hasBelow60 = data.some((r) => parseFloat(r[field]) < 60);
      const ranges = [];
      if (hasAbove60) ranges.push("Above 60%");
      if (hasBelow60) ranges.push("Below 60%");
      return ranges.length > 0 ? ranges : ["Above 60%", "Below 60%"];
    };

    return {
      gender: getUnique("gender"),
      passingYear: getUnique("passingYear", true),
      currentState: getUnique("currentState"),
      birthplaceState: getUnique("birthplaceState"),
      collegeState: getUnique("collegeState"),
      tenthPercentage: getPercentRanges("tenthPercentage"),
      twelfthPercentage: getPercentRanges("twelfthPercentage"),
      degree: getUnique("degree"),
      internshipExp: getUnique("internshipExp"),
      fullTimeExp: getUnique("fullTimeExp"),
      totalExp: getUnique("totalExp"),
    };
  }, [tableData]);

  // Calculate active filter count
  const activeFilterCount = useMemo(() => {
    return Object.values(filters || {}).filter(
      (v) => Boolean(v && String(v).trim() !== "")
    ).length;
  }, [filters]);

  // All 11 filters structured in exact 4-column balanced layout
  const filterList = useMemo(
    () => [
      // Row 1: Demographics & Geography (4 items)
      {
        key: "gender",
        label: "Gender",
        placeholder: "Select Gender",
        options: dynamicOptions.gender,
      },
      {
        key: "currentState",
        label: "Current State",
        placeholder: "Select State",
        options: dynamicOptions.currentState,
      },
      {
        key: "birthplaceState",
        label: "Birthplace State",
        placeholder: "Select State",
        options: dynamicOptions.birthplaceState,
      },
      {
        key: "collegeState",
        label: "College State",
        placeholder: "Select State",
        options: dynamicOptions.collegeState,
      },

      // Row 2: Academics (4 items)
      {
        key: "degree",
        label: "Degree",
        placeholder: "Select Degree",
        options: dynamicOptions.degree,
      },
      {
        key: "passingYear",
        label: "Passing Year",
        placeholder: "Select Passing Year",
        options: dynamicOptions.passingYear,
      },
      {
        key: "tenthPercentage",
        label: "10th %",
        placeholder: "Select Range",
        options: dynamicOptions.tenthPercentage,
      },
      {
        key: "twelfthPercentage",
        label: "12th %",
        placeholder: "Select Range",
        options: dynamicOptions.twelfthPercentage,
      },

      // Row 3: Experience (3 items + 1 Reset Action button in column 4)
      {
        key: "totalExp",
        label: "Total Experience",
        placeholder: "Select Range",
        options: dynamicOptions.totalExp,
      },
      {
        key: "internshipExp",
        label: "Internship Experience",
        placeholder: "Select Option",
        options: dynamicOptions.internshipExp,
      },
      {
        key: "fullTimeExp",
        label: "Full Time Experience",
        placeholder: "Select Option",
        options: dynamicOptions.fullTimeExp,
      },
    ],
    [dynamicOptions]
  );

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5 border-b border-slate-100">
      {/* Master Toolbar Row: Search on Left | Created Date + Filters Toggle + Reset + Export on Right */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4">
        {/* Search Bar */}
        <div className="flex-1 min-w-[240px] max-w-full lg:max-w-md">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by name, unique ID, email, mobile no, college, city..."
              className="w-full h-10 pl-10 pr-9 text-xs sm:text-[13px] rounded-xl border border-slate-200 bg-white placeholder-[#94A3B8] text-slate-800 outline-none hover:border-slate-300 focus:border-[#0A58D0] focus:ring-2 focus:ring-[#0A58D0]/10 transition-all shadow-2xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="w-5 h-5 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 absolute right-3 transition-colors cursor-pointer"
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Action Controls Group: Date + Filters Toggle + Reset + Export */}
        <div className="flex items-end gap-2 sm:gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
          {/* Created Date From & To */}
          <div className="flex flex-col gap-1.5 shrink-0">
            <label className="text-xs font-semibold text-slate-700 select-none">
              Created Date
            </label>
            <div className="flex items-center gap-1.5">
              <EnquiryDatePicker
                value={fromDate}
                onChange={onFromDateChange}
                label="From"
                placeholder="DD/MM/YYYY"
              />
              <EnquiryDatePicker
                value={toDate}
                onChange={onToDateChange}
                label="To"
                placeholder="DD/MM/YYYY"
              />
            </div>
          </div>

          {/* Filters Toggle Accordion Button */}
          <button
            type="button"
            onClick={() => setShowFilters((prev) => !prev)}
            className={`h-10 inline-flex items-center gap-2 px-3 sm:px-3.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all cursor-pointer select-none shadow-2xs ${
              activeFilterCount > 0
                ? "bg-blue-50/70 border border-[#0A58D0] text-[#0A58D0]"
                : showFilters
                ? "bg-slate-100 border border-slate-300 text-slate-800"
                : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-[#0A58D0] text-white text-[10px] font-bold">
                {activeFilterCount}
              </span>
            )}
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                showFilters ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Reset All Button */}
          <button
            type="button"
            onClick={onResetAll || onResetFilters}
            className="h-10 inline-flex items-center gap-1.5 px-3.5 sm:px-4 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] rounded-xl text-xs sm:text-[13px] font-semibold text-slate-700 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span>Reset</span>
          </button>

          {/* Export Dropdown Button */}
          <div className="relative" ref={exportMenuRef}>
            <button
              type="button"
              onClick={() => setShowExportMenu((prev) => !prev)}
              className="h-10 inline-flex items-center gap-2 px-3.5 sm:px-4 bg-[#0A58D0] hover:bg-[#0848AA] active:scale-[0.98] text-white rounded-xl text-xs sm:text-[13px] font-semibold shadow-xs hover:shadow transition-all cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 text-white shrink-0" />
              <span>Export</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${
                  showExportMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showExportMenu && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white border border-slate-200 rounded-xl shadow-xl py-1.5 z-40 animate-in fade-in slide-in-from-top-1 duration-150">
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    if (onExport) onExport("csv");
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0A58D0] transition-colors cursor-pointer text-left"
                >
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span>Export as CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    if (onExport) onExport("excel");
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0A58D0] transition-colors cursor-pointer text-left"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  <span>Export as Excel</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable 11 Filters Grid Section */}
      {showFilters && (
        <div className="bg-[#f8fafd] border border-slate-200/80 rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-1 border-b border-slate-200/60">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0A58D0]" /> Filter Candidates
            </span>
            {activeFilterCount > 0 && (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-500 font-medium">
                  <span className="font-bold text-[#0A58D0]">{activeFilterCount}</span> filter{activeFilterCount > 1 ? "s" : ""} active
                </span>
                <span className="text-slate-300">•</span>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
                >
                  Clear All
                </button>
              </div>
            )}
          </div>

          {/* Balanced Grid: 6 cols on xl, 4 cols on lg, 3 cols on md (12 cells total) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 sm:gap-3.5">
            {filterList.map((item) => (
              <FilterSelect
                key={item.key}
                label={item.label}
                value={filters[item.key]}
                onChange={(val) => onFilterChange(item.key, val)}
                options={item.options}
                placeholder={item.placeholder}
              />
            ))}

            {/* 12th Cell: Aligned Reset Action Button */}
            <div className="flex flex-col justify-end">
              <label className="text-xs font-semibold text-transparent select-none mb-1.5 hidden md:block">
                &nbsp;
              </label>
              <button
                type="button"
                onClick={onResetFilters}
                className="w-full h-10 inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] rounded-xl text-xs sm:text-[13px] font-semibold text-slate-700 shadow-2xs transition-all cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
                <span>Reset All Filters</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default UserManagementFilters;
