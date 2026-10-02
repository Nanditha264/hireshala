import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import AdminSearchBar from '../../../../components/admin/common/AdminSearchBar';

const filterOptions = [
  { label: "ALL", value: "All", color: "text-black" },
  { label: "Under Review", value: "Under Review", color: "text-[#5B50E8]" },
  { label: "On Hold", value: "On Hold", color: "text-[#E65C00]" },
  { label: "Approved", value: "Approved", color: "text-[#10A342]" },
  { label: "Rejected", value: "Rejected", color: "text-[#DC2626]" },
];

export default function SearchFilterBar({ 
  value, 
  onChange, 
  filterType = "All", 
  setFilterType 
}) { 
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex items-center gap-3">
      {/* Search Input */}
      <AdminSearchBar
        value={value}
        onChange={(e) => onChange?.(e.target ? e.target.value : e)}
        onClear={() => onChange?.("")}
        placeholder="Search by Name, Company, Email, Phone..."
        className="flex-1"
      />

      {/* Filter Button & Dropdown Container */}
      <div className="relative z-[35] shrink-0" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsFilterOpen((prev) => !prev)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-600 hover:bg-gray-50 shrink-0"
        > 
          <span>{filterType === "All" ? "Filter" : filterType}</span>
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${isFilterOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Dropdown Menu */}
        {isFilterOpen && (
          <div className="absolute right-0 top-[calc(100%+0.25rem)] z-[50] w-[200px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-[#334155] bg-white shadow-lg">
            <div className="py-2.5 px-1">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    setFilterType?.(option.value);
                    setIsFilterOpen(false);
                  }}
                  className={`block w-full px-4 py-2 text-left text-sm font-medium whitespace-nowrap transition-colors hover:bg-gray-50 ${option.color}`}
                >
                  {option.label}
                </button> 
              ))} 
            </div> 
          </div> 
        )} 
      </div> 
    </div> 
  ); 
}