import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { ChevronDown, Search, Check } from "lucide-react";

/**
 * Custom Select Component
 * High-performance, secure Hireshala UI Selector with memoized filtering,
 * WCAG accessibility, and click-outside optimization.
 */
export default function Select({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
  searchable = false,
  required = false,
  error = "",
  className = "",
  disabled = false,
  name = "",
  icon: Icon = null,
  innerLabel = "",
  dropdownPosition = "auto",
  size = "default",
  labelClassName = "",
  buttonClassName = "",
  creatable = false,
  creatableText = "Use",
  searchPlaceholder = "Search options...",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [openUpwards, setOpenUpwards] = useState(false);
  const dropdownRef = useRef(null);

  // Smart dropdown position detection: flips upward if bottom space is tight
  useEffect(() => {
    if (!isOpen) {
      setOpenUpwards(false);
      return;
    }

    if (dropdownPosition === "top") {
      setOpenUpwards(true);
      return;
    }
    if (dropdownPosition === "bottom") {
      setOpenUpwards(false);
      return;
    }

    if (dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      if (spaceBelow < 250 && spaceAbove > 200) {
        setOpenUpwards(true);
      } else {
        setOpenUpwards(false);
      }
    }
  }, [isOpen, dropdownPosition]);

  // Memoize option normalization for performance
  const normalizedOptions = useMemo(() => {
    if (!Array.isArray(options)) return [];
    return options.map((opt) => {
      if (typeof opt === "object" && opt !== null) {
        return {
          label: String(opt.label ?? opt.name ?? opt.value ?? ""),
          value: String(opt.value ?? opt.label ?? opt.id ?? ""),
        };
      }
      const strVal = String(opt ?? "");
      return { label: strVal, value: strVal };
    });
  }, [options]);

  // Memoize currently selected option lookup
  const selectedOption = useMemo(() => {
    const targetVal = String(value ?? "");
    const found = normalizedOptions.find((opt) => opt.value === targetVal);
    if (found) return found;
    if (creatable && targetVal) {
      return { label: targetVal, value: targetVal };
    }
    return null;
  }, [normalizedOptions, value, creatable]);

  // Auto-enable search if searchable is true OR if list has 8 or more items
  const shouldShowSearch = searchable || normalizedOptions.length >= 8;

  // Memoize search-filtered options to prevent array re-allocations on un-related renders
  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return normalizedOptions;
    const lowerSearch = searchTerm.toLowerCase();
    return normalizedOptions.filter((opt) =>
      opt.label.toLowerCase().includes(lowerSearch)
    );
  }, [normalizedOptions, searchTerm]);

  // Check if current search has an exact case-insensitive match
  const hasExactMatch = useMemo(() => {
    if (!searchTerm.trim()) return false;
    const lower = searchTerm.trim().toLowerCase();
    return normalizedOptions.some((opt) => opt.label.toLowerCase() === lower);
  }, [normalizedOptions, searchTerm]);

  // Optimized click-outside listener: Only attaches when open
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchTerm("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = useCallback(
    (optionValue) => {
      if (disabled) return;
      if (onChange) {
        onChange(optionValue);
      }
      setIsOpen(false);
      setSearchTerm("");
    },
    [disabled, onChange]
  );

  return (
    <div
      className={`w-full flex flex-col gap-1.5 transition-all ${
        isOpen ? "relative z-30" : "relative z-0"
      } ${className}`}
      ref={dropdownRef}
    >
      {label && (
        <label
          className={`block select-none ${
            labelClassName
              ? labelClassName
              : size === "sm"
              ? "text-xs font-semibold text-slate-800"
              : "text-sm font-bold text-gray-800"
          }`}
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative w-full">
        <button
          type="button"
          name={name}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`
            w-full ${innerLabel ? "h-[54px]" : size === "sm" ? "h-10" : "h-12"} ${
              size === "sm" ? "px-3.5 text-xs" : "px-4 text-sm"
            } rounded-xl border text-left font-medium
            flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer
            ${
              disabled
                ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                : error
                ? "bg-red-50/30 border-red-500 text-gray-900 focus:ring-2 focus:ring-red-200"
                : isOpen
                ? "bg-white border-[#2563EB] ring-2 ring-[#2563EB]/20 text-gray-900 shadow-sm"
                : "bg-white border-[#D1D5DB] text-gray-900 hover:border-[#9CA3AF]"
            }
            ${buttonClassName}
          `}
        >
          <div className="flex items-center gap-2.5 truncate">
            {Icon && <Icon size={size === "sm" ? 16 : 18} className="shrink-0 text-gray-400 pointer-events-none" />}
            <div className="flex flex-col truncate text-left">
              {innerLabel && (
                <span className="text-[11px] text-gray-400 font-normal leading-none mb-1">
                  {innerLabel}
                </span>
              )}
              <span
                className={`truncate ${
                  !selectedOption ? "text-gray-400 font-normal" : "text-gray-800 font-semibold"
                } ${size === "sm" ? "text-xs" : "text-sm"}`}
              >
                {selectedOption ? selectedOption.label : placeholder}
              </span>
            </div>
          </div>
          <ChevronDown
            size={size === "sm" ? 16 : 18}
            className={`shrink-0 text-gray-500 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#2563EB]" : ""
            }`}
          />
        </button>

        {isOpen && !disabled && (
          <div
            role="listbox"
            className={`absolute left-0 right-0 z-50 bg-white border border-[#E2E8F0] rounded-xl shadow-2xl overflow-hidden transition-all duration-150 ${
              openUpwards
                ? "bottom-full mb-1.5 animate-in fade-in slide-in-from-bottom-1"
                : "top-full mt-1.5 animate-in fade-in slide-in-from-top-1"
            }`}
          >
            {shouldShowSearch && (
              <div className="p-2 border-b border-slate-100 bg-slate-50/50">
                <div className="relative flex items-center">
                  <Search size={15} className="absolute left-3 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        if (filteredOptions.length > 0) {
                          handleSelect(filteredOptions[0].value);
                        } else if (creatable && searchTerm.trim()) {
                          handleSelect(searchTerm.trim());
                        }
                      }
                    }}
                    placeholder={searchPlaceholder}
                    className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
                    autoFocus
                  />
                </div>
              </div>
            )}

            <div className="max-h-48 sm:max-h-52 overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-slate-200">
              {creatable && searchTerm.trim() && !hasExactMatch && (
                <div
                  role="option"
                  onClick={() => handleSelect(searchTerm.trim())}
                  className="p-2 sm:px-3 sm:py-2 text-xs rounded-lg cursor-pointer flex items-center justify-between gap-2 transition-colors bg-blue-50/80 hover:bg-blue-100 text-[#2563EB] font-semibold border border-dashed border-[#2563EB]/40 mb-1.5"
                >
                  <span className="truncate">
                    + {creatableText} &ldquo;{searchTerm.trim()}&rdquo;
                  </span>
                  <span className="text-[10px] font-semibold text-[#2563EB] bg-white px-2 py-0.5 rounded-full border border-blue-200 shrink-0">
                    Custom
                  </span>
                </div>
              )}

              {filteredOptions.length === 0 && (!creatable || !searchTerm.trim() || hasExactMatch) ? (
                <div className="px-3 py-4 text-xs text-center text-slate-400">
                  No matching options found
                </div>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isSelected = String(opt.value) === String(value ?? "");
                  return (
                    <div
                      key={`${opt.value}-${idx}`}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleSelect(opt.value)}
                      className={`
                        ${size === "sm" ? "px-3 py-2 text-xs" : "px-3.5 py-2.5 text-xs sm:text-sm"} rounded-lg cursor-pointer
                        flex items-center justify-between gap-2 transition-colors
                        ${
                          isSelected
                            ? "bg-blue-50 text-[#2563EB] font-bold"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium"
                        }
                      `}
                    >
                      <span className="break-words line-clamp-2 leading-snug text-left">{opt.label}</span>
                      {isSelected && <Check size={16} className="shrink-0 text-[#2563EB]" />}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {error && <span className="text-xs text-red-500 font-medium mt-0.5">{error}</span>}
    </div>
  );
}
