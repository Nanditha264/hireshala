import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function StatusFilterDropdown({
  value,
  onChange,
  options = [],
  placeholder = "Status",
  allLabel = "Status",
  dropdownWidth = "w-[165px] sm:w-[185px]",
  buttonClassName = "",
  title,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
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

  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel =
    value === "All" || value === "ALL"
      ? allLabel
      : selectedOption?.label || value || placeholder;

  const headerTitle = title || allLabel || placeholder || "Filter";

  return (
    <div
      className="relative flex-1 md:flex-none min-w-[120px] sm:min-w-[130px]"
      ref={dropdownRef}
    >
      <button
        type="button"
        aria-label={`Filter by ${headerTitle}`}
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          buttonClassName ||
          "flex h-[38px] sm:h-[42px] w-full items-center justify-between gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs sm:text-sm font-semibold text-slate-700 outline-none hover:bg-slate-50 transition cursor-pointer"
        }
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown
          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute right-0 top-[calc(100%+6px)] z-50 ${dropdownWidth} max-w-[calc(100vw-2rem)] rounded-[16px] border border-[#D8E1EF] bg-white shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150`}
        >
          <div className="border-b border-[#D8E1EF] px-4 py-3 bg-white">
            <span className="text-[14px] font-bold text-[#18253A]">{headerTitle}</span>
          </div>

          <div className="p-3 space-y-2.5 sm:p-4 sm:space-y-3 bg-white">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`block w-full text-left text-[13px] font-semibold ${
                  option.color || "text-[#18253A]"
                } transition hover:opacity-75 cursor-pointer`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
