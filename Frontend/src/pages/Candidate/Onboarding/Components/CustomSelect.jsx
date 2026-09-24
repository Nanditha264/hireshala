import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown, Search } from "lucide-react";

// `innerLabel` renders a small caption inside the box (used for
// "Percentage Range" on the Academic Credentials screen).
function CustomSelect({
  label,
  required,
  name,
  value,
  onChange,
  options = [],
  error,
  placeholder,
  innerLabel,
  disabled,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [openUpward, setOpenUpward] = useState(false);
  const wrapperRef = useRef(null);
  const searchInputRef = useRef(null);

  // Approx. height the dropdown panel needs: option list (max 260px) +
  // search bar (~48px, only when options.length > 5) + margins.
  const estimatedDropdownHeight = (options.length > 5 ? 48 : 0) + 260 + 16;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
        setSearchTerm("");
        setHighlightedIndex(0);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && options.length > 5) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen, options.length]);

  // Decide whether to open the panel above or below the trigger, based on
  // actual remaining space in the viewport, so it never spills out of the
  // card it lives in.
  const openDropdown = () => {
    if (wrapperRef.current) {
      const rect = wrapperRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;

      const fitsBelow = spaceBelow >= estimatedDropdownHeight;
      const fitsAboveBetter = !fitsBelow && spaceAbove > spaceBelow;

      setOpenUpward(fitsAboveBetter);
    }
    setIsOpen(true);
  };

  const handleSelect = (option) => {
    onChange({ target: { name, value: option, type: "select" } });
    setIsOpen(false);
    setSearchTerm("");
    setHighlightedIndex(0);
  };

  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  // Reset highlighted index when filtered options change
  useEffect(() => {
    setHighlightedIndex(0);
  }, [searchTerm]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      if (filteredOptions.length > 0) {
        const selected = filteredOptions[highlightedIndex] || filteredOptions[0];
        handleSelect(selected);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev < filteredOptions.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setSearchTerm("");
      setHighlightedIndex(0);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      {label && (
        <label className="text-sm font-medium text-[#64748B]">
          <b>{label}</b>
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Height and text size match the shared inputStyle in BasicDetails
          so this box lines up with the inputs beside it. */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
            setSearchTerm("");
          } else {
            openDropdown();
          }
        }}
        className={`w-full ${
          innerLabel ? "h-[64px] md:h-[56px]" : "h-12 md:h-[46px]"
        } mt-1 flex items-center justify-between gap-2 border border-[#C3C6D5] rounded-lg px-4 text-base md:text-[15px] text-left bg-white cursor-pointer outline-none focus:border-[#012C95] disabled:bg-[#F1F5F9] disabled:cursor-not-allowed`}
      >
        {/* min-w-0 + truncate stop long state names pushing the chevron
            off the right edge on a narrow screen. */}
        <span className="flex flex-col min-w-0 flex-1">
          {innerLabel && <span className="text-[11px] text-[#94A3B8] leading-none mb-[6px]">{innerLabel}</span>}
          <span className={`block truncate ${value ? "text-[#31373F]" : "text-[#94A3B8]"}`}>
            {value || placeholder}
          </span>
        </span>
        <ChevronDown className={`text-[#64748B] shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} size={16} />
      </button>

      {/* Panel is narrower than the trigger and pinned to its right edge, so
          the field to the left of it stays readable. Full width on phones. */}
      {isOpen && (
        <div
          className={`absolute z-30 right-0 w-full md:w-[70%] md:min-w-[230px] bg-white rounded-[12px] border border-[#C3C6D5] shadow-[0_6px_20px_rgba(0,0,0,0.10)] flex flex-col overflow-hidden ${
            openUpward ? "bottom-full mb-2" : "top-full mt-2"
          }`}
        >
          {/* Search bar when options > 5 */}
          {options.length > 5 && (
            <div className="p-2 border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <div className="relative flex items-center">
                <Search size={14} className="absolute left-3 text-[#94A3B8]" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder={`Search ${label || "option"}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full h-10 md:h-9 pl-8 pr-3 text-base md:text-sm bg-white border border-[#CBD5E1] rounded-md outline-none focus:border-[#2563EB] text-[#334155]"
                />
              </div>
            </div>
          )}

          {/* Filtered list */}
          <div className="overflow-y-auto max-h-[260px]">
            {/* Placeholder row — divider below it separates it from the
                options; clicking it clears the current choice. */}
            {!searchTerm && (
              <button
                type="button"
                onClick={() => handleSelect("")}
                onKeyDown={handleKeyDown}
                className="w-full text-left flex items-center gap-3 px-4 py-3 border-b border-[#C3C6D5] cursor-pointer text-[15px] text-[#8B93A5] hover:bg-[#F8FAFC] transition-colors"
              >
                <span className="w-4 shrink-0">
                  {!value && <Check className="text-[#8B93A5]" size={16} strokeWidth={2} />}
                </span>
                <span>{placeholder}</span>
              </button>
            )}

            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleSelect(option)}
                  onKeyDown={handleKeyDown}
                  className="w-full text-left flex items-center gap-3 px-4 py-3 cursor-pointer text-[15px] text-[#1A1A1A] hover:bg-[#F8FAFC] transition-colors"
                >
                  <span className="w-4 shrink-0">
                    {value === option && <Check className="text-[#1A1A1A]" size={16} strokeWidth={2} />}
                  </span>
                  <span>{option}</span>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-[#94A3B8] text-center">
                No matching options found
              </div>
            )}
          </div>
        </div>
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

export default CustomSelect;