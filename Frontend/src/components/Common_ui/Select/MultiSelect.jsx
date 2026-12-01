import { useState, useRef, useMemo, useCallback, useId } from "react";
import { ChevronDown, Check, X } from "lucide-react";
import {
  normalizeSelectOptions,
  filterSelectOptions,
  useSelectClickOutside,
  resolveErrorMessage,
} from "./selectUtils";
import { SelectLabel, SelectSearchInput, SelectError } from "./SelectParts";

/**
 * Custom MultiSelect Component
 * High-performance, secure Hireshala UI multi-option selector with memoization & ARIA roles.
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
  const multiSelectId = useId();
  const listboxId = useId();

  const normalizedOptions = useMemo(
    () => normalizeSelectOptions(options),
    [options]
  );

  const shouldShowSearch = searchable || normalizedOptions.length >= 8;

  const filteredOptions = useMemo(
    () => filterSelectOptions(normalizedOptions, searchTerm),
    [normalizedOptions, searchTerm]
  );

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setSearchTerm("");
  }, []);

  useSelectClickOutside(isOpen, dropdownRef, closeDropdown);

  const handleToggle = useCallback(
    (val) => {
      if (disabled) return;
      if (onToggle) {
        onToggle(val);
      }
    },
    [disabled, onToggle]
  );

  const handleTriggerToggle = useCallback(() => {
    if (!disabled) {
      setIsOpen((prev) => !prev);
    }
  }, [disabled]);

  const handleTriggerKeyDown = useCallback(
    (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleTriggerToggle();
      } else if (event.key === "Escape" && isOpen) {
        closeDropdown();
      }
    },
    [handleTriggerToggle, isOpen, closeDropdown]
  );

  const hasError = Boolean(resolveErrorMessage(error));

  const stateClass = disabled
    ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
    : hasError
      ? "bg-red-50/30 border-red-500 text-gray-900 focus:ring-2 focus:ring-red-200"
      : isOpen
        ? "bg-white border-[#2563EB] ring-2 ring-[#2563EB]/20 text-gray-900 shadow-sm"
        : "bg-white border-[#D1D5DB] text-gray-900 hover:border-[#9CA3AF]";

  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`} ref={dropdownRef}>
      <SelectLabel
        htmlFor={multiSelectId}
        label={label}
        required={required}
      />

      <div className="relative w-full">
        <div
          id={multiSelectId}
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          onClick={handleTriggerToggle}
          onKeyDown={handleTriggerKeyDown}
          className={`
            w-full min-h-[48px] px-3.5 py-2 rounded-xl border text-left text-sm font-medium
            flex items-center justify-between gap-2 cursor-pointer transition-all duration-200
            ${stateClass}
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
                    <button
                      type="button"
                      aria-label={`Remove ${displayLabel}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggle(val);
                      }}
                      className="cursor-pointer hover:text-blue-800 shrink-0 inline-flex items-center"
                    >
                      <X size={13} />
                    </button>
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
            id={listboxId}
            role="listbox"
            className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white border border-[#E2E8F0] rounded-xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-1 duration-150"
          >
            {shouldShowSearch && (
              <SelectSearchInput
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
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
                    <button
                      key={`${opt.value}-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isChecked}
                      onClick={() => handleToggle(opt.value)}
                      className={`
                        w-full text-left flex items-center justify-between px-3 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors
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
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      <SelectError error={error} />
    </div>
  );
}
