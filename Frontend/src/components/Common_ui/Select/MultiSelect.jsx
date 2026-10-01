import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { ChevronDown, Check, X, Search } from "lucide-react";

/**
 * Custom MultiSelect Component
 * High-performance, secure HireShala UI multi-option selector with memoization & ARIA roles.
 */
export default function MultiSelect({
  label,
  selectedValues = [],
  onToggle,
  options = [],
  placeholder = "Select options",
  searchable = false,
  required = false,
  error = "",
  className = "",
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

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

  const shouldShowSearch = searchable || normalizedOptions.length >= 8;

  // Memoize filtered options
  const filteredOptions = useMemo(() => {
    if (!searchTerm.trim()) return normalizedOptions;
    const lowerSearch = searchTerm.toLowerCase();
    return normalizedOptions.filter((opt) =>
      opt.label.toLowerCase().includes(lowerSearch)
    );
  }, [normalizedOptions, searchTerm]);

  // Conditional click-outside listener: Only active when open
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

  const handleToggle = useCallback(
    (val) => {
      if (disabled) return;
      if (onToggle) {
        onToggle(val);
      }
    },
    [disabled, onToggle]
  );

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`} ref={dropdownRef}>
      {label && (
        <label className="block text-sm font-bold text-gray-800 select-none">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className="relative w-full">
        <div
          role="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => !disabled && setIsOpen((prev) => !prev)}
          className={`
            w-full min-h-[48px] px-3.5 py-2 rounded-xl border text-left text-sm font-medium
            flex items-center justify-between gap-2 cursor-pointer transition-all duration-200
            ${
              disabled
                ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                : error
                ? "bg-red-50/30 border-red-500 text-gray-900 focus:ring-2 focus:ring-red-200"
                : isOpen
                ? "bg-white border-[#2563EB] ring-2 ring-[#2563EB]/20 text-gray-900 shadow-sm"
                : "bg-white border-[#D1D5DB] text-gray-900 hover:border-[#9CA3AF]"
            }
          `}
        >
          <div className="flex flex-wrap items-center gap-1.5 grow min-w-0">
            {selectedValues.length === 0 ? (
              <span className="text-gray-400 font-normal">{placeholder}</span>
            ) : (
              selectedValues.map((val) => {
                const optObj = normalizedOptions.find(
                  (o) => String(o.value) === String(val)
                );
                const displayLabel = optObj ? optObj.label : String(val);
                return (
                  <span
                    key={val}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-50 text-[#2563EB] border border-blue-200"
                  >
                    <span>{displayLabel}</span>
                    <X
                      size={13}
                      className="cursor-pointer hover:text-blue-800 shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggle(val);
                      }}
                    />
                  </span>
                );
              })
            )}
          </div>
          <ChevronDown
            size={18}
            className={`shrink-0 text-gray-500 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#2563EB]" : ""
            }`}
          />
        </div>

        {isOpen && !disabled && (
          <div
            role="listbox"
            className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-[#E2E8F0] rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150"
          >
            {shouldShowSearch && (
              <div className="p-2 border-b border-slate-100 bg-slate-50/50">
                <div className="relative flex items-center">
                  <Search size={15} className="absolute left-3 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search options..."
                    className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
                    autoFocus
                  />
                </div>
              </div>
            )}

            <div className="max-h-60 overflow-y-auto p-1.5 space-y-0.5 scrollbar-thin scrollbar-thumb-slate-200">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-4 text-xs text-center text-slate-400">
                  No matching options found
                </div>
              ) : (
                filteredOptions.map((opt, idx) => {
                  const isChecked = selectedValues.some(
                    (v) => String(v) === String(opt.value)
                  );
                  return (
                    <div
                      key={`${opt.value}-${idx}`}
                      role="option"
                      aria-selected={isChecked}
                      onClick={() => handleToggle(opt.value)}
                      className={`
                        flex items-center justify-between px-3 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors
                        ${
                          isChecked
                            ? "bg-blue-50 text-[#2563EB] font-bold"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                        }
                      `}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <div
                          className={`
                            w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors
                            ${
                              isChecked
                                ? "bg-[#2563EB] border-[#2563EB]"
                                : "border-slate-300 bg-white"
                            }
                          `}
                        >
                          {isChecked && <Check size={12} className="text-white stroke-[3]" />}
                        </div>
                        <span className="truncate">{opt.label}</span>
                      </div>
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
