import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { ChevronDown, Search, Check, X } from "lucide-react";

/**
 * CustomFilterSelect
 * Premium, accessible, high-performance Selector UI matching Hireshala design.
 */
const CustomFilterSelect = ({
  label,
  value = "All",
  onChange,
  options = [],
  placeholder = "Select...",
  allLabel = "All",
  className = "",
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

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
      document.addEventListener("touchstart", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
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

  // Focus search input on open
  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Determine if a non-default value is selected
  const isSelected = Boolean(value && value !== "All" && value !== "");

  // Display text for the button
  const displayLabel = isSelected ? value : allLabel || placeholder;

  // Filter options based on search input
  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return options;
    const lower = searchTerm.toLowerCase().trim();
    return options.filter((opt) => String(opt).toLowerCase().includes(lower));
  }, [options, searchTerm]);

  // Show search bar if options list is moderately long
  const showSearch = options.length >= 6;

  const handleSelect = useCallback(
    (val) => {
      onChange(val);
      setIsOpen(false);
      setSearchTerm("");
    },
    [onChange]
  );

  const handleClear = useCallback(
    (e) => {
      e.stopPropagation();
      onChange("All");
      setIsOpen(false);
      setSearchTerm("");
    },
    [onChange]
  );

  return (
    <div
      ref={dropdownRef}
      className={`flex flex-col min-w-0 relative ${isOpen ? "z-40" : "z-10"} ${className}`}
    >
      {/* Label */}
      {label && (
        <label className="block text-[11px] font-semibold text-[#475569] mb-1.5 select-none truncate">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`w-full h-9 px-3 rounded-lg border text-left text-xs flex items-center justify-between gap-1.5 transition-all select-none cursor-pointer shadow-2xs ${
            disabled
              ? "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
              : isOpen
              ? "bg-white border-[#2563EB] ring-2 ring-[#2563EB]/15 text-[#0F172A]"
              : isSelected
              ? "bg-[#EFF6FF]/60 border-[#BFDBFE] text-[#2563EB] font-medium hover:border-[#2563EB]"
              : "bg-white border-[#E2E8F0] hover:border-[#CBD5E1] text-[#334155]"
          }`}
        >
          <span className="truncate">
            {displayLabel}
          </span>

          <div className="flex items-center gap-1 shrink-0">
            {isSelected && !disabled && (
              <span
                role="button"
                tabIndex={0}
                onClick={handleClear}
                className="w-4 h-4 rounded-full hover:bg-blue-100 text-blue-500 hover:text-blue-700 flex items-center justify-center transition cursor-pointer"
                title="Clear selection"
              >
                <X className="w-3 h-3 stroke-[2.5]" />
              </span>
            )}
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#64748B] transition-transform duration-200 shrink-0 ${
                isOpen ? "rotate-180 text-[#2563EB]" : ""
              }`}
            />
          </div>
        </button>

        {/* Dropdown Menu Popup */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+4px)] bg-white border border-[#E2E8F0] rounded-xl shadow-xl py-1.5 z-50 min-w-[210px] max-w-[calc(100vw-2rem)] animate-in fade-in zoom-in-95 duration-150">
            {/* Search Input for longer lists */}
            {showSearch && (
              <div className="px-2.5 pb-2 pt-1 border-b border-[#F1F5F9]">
                <div className="relative flex items-center">
                  <Search className="w-3.5 h-3.5 text-[#94A3B8] absolute left-2.5 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search options..."
                    className="w-full h-7.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-md pl-8 pr-2.5 text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none focus:bg-white focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-colors"
                  />
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      className="absolute right-2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Options List */}
            <div className="max-h-56 overflow-y-auto py-1 divide-y divide-[#F8FAFC]/50">
              {/* "All" Option */}
              <button
                type="button"
                onClick={() => handleSelect("All")}
                className={`w-full px-3 py-1.5 text-xs text-left flex items-center justify-between transition cursor-pointer ${
                  !isSelected
                    ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                    : "text-[#334155] hover:bg-slate-50"
                }`}
              >
                <span>{allLabel}</span>
                {!isSelected && <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />}
              </button>

              {/* Dynamic Options */}
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-3 text-center text-xs text-[#94A3B8]">
                  No matching options
                </div>
              ) : (
                filteredOptions.map((opt) => {
                  const isCurrent = value === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(opt)}
                      className={`w-full px-3 py-1.5 text-xs text-left flex items-center justify-between transition cursor-pointer ${
                        isCurrent
                          ? "bg-[#EFF6FF] text-[#2563EB] font-semibold"
                          : "text-[#334155] hover:bg-slate-50"
                      }`}
                    >
                      <span className="truncate pr-2">{opt}</span>
                      {isCurrent && (
                        <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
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
};

export default React.memo(CustomFilterSelect);

