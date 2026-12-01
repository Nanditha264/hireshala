import { useState, useRef, useMemo, useCallback, useId } from "react";
import { ChevronDown, Check } from "lucide-react";
import {
  normalizeSelectOptions,
  filterSelectOptions,
  useSelectClickOutside,
  resolveErrorMessage,
} from "./selectUtils";
import { SelectLabel, SelectSearchInput, SelectError } from "./SelectParts";

function getSelectedOption(options, value, creatable) {
  const targetVal = String(value ?? "");
  const found = options.find((opt) => opt.value === targetVal);

  if (found) return found;
  if (creatable && targetVal) {
    return { label: targetVal, value: targetVal };
  }

  return null;
}

function computeOpenUpwards(dropdownRef, dropdownPosition) {
  if (dropdownPosition === "top") return true;
  if (dropdownPosition === "bottom") return false;

  const element = dropdownRef.current;
  if (!element) return false;

  const rect = element.getBoundingClientRect();
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;

  return spaceBelow < 250 && spaceAbove > 200;
}

function SelectTrigger({
  id,
  name,
  disabled,
  isOpen,
  onToggle,
  innerLabel,
  size,
  buttonClassName,
  hasError,
  Icon,
  selectedOption,
  placeholder,
}) {
  const heightClass = innerLabel
    ? "h-[54px]"
    : size === "sm"
      ? "h-10"
      : "h-12";

  const paddingClass = size === "sm" ? "px-3.5 text-xs" : "px-4 text-sm";

  const stateClass = disabled
    ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
    : hasError
      ? "bg-red-50/30 border-red-500 text-gray-900 focus:ring-2 focus:ring-red-200"
      : isOpen
        ? "bg-white border-[#2563EB] ring-2 ring-[#2563EB]/20 text-gray-900 shadow-sm"
        : "bg-white border-[#D1D5DB] text-gray-900 hover:border-[#9CA3AF]";

  const selectedTextClass = selectedOption
    ? "text-gray-800 font-semibold"
    : "text-gray-400 font-normal";

  return (
    <div className="relative w-full">
      <button
        id={id}
        type="button"
        name={name}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={onToggle}
        className={`
          w-full ${heightClass} ${paddingClass}
          rounded-xl border text-left font-medium
          flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer
          ${stateClass}
          ${buttonClassName}
        `}
      >
        <div className="flex items-center gap-2.5 truncate">
          {Icon && (
            <Icon
              size={size === "sm" ? 16 : 18}
              className="shrink-0 text-gray-400 pointer-events-none"
            />
          )}

          <div className="flex flex-col truncate text-left">
            {innerLabel && (
              <span className="text-[11px] text-gray-400 font-normal leading-none mb-1">
                {innerLabel}
              </span>
            )}

            <span
              className={`truncate ${selectedTextClass} ${
                size === "sm" ? "text-xs" : "text-sm"
              }`}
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
    </div>
  );
}

function SelectOption({ option, value, size, onSelect }) {
  const isSelected = String(option.value) === String(value ?? "");

  const sizeClass =
    size === "sm" ? "px-3 py-2 text-xs" : "px-3.5 py-2.5 text-xs sm:text-sm";

  const stateClass = isSelected
    ? "bg-blue-50 text-[#2563EB] font-bold"
    : "text-slate-700 hover:bg-slate-50 hover:text-slate-900 font-medium";

  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      onClick={() => onSelect(option.value)}
      className={`
        w-full text-left ${sizeClass} rounded-lg cursor-pointer
        flex items-center justify-between gap-2 transition-colors
        ${stateClass}
      `}
    >
      <span className="break-words line-clamp-2 leading-snug text-left">
        {option.label}
      </span>
      {isSelected && <Check size={16} className="shrink-0 text-[#2563EB]" />}
    </button>
  );
}

function SelectDropdown({
  openUpwards,
  shouldShowSearch,
  searchTerm,
  setSearchTerm,
  searchPlaceholder,
  filteredOptions,
  creatable,
  creatableText,
  hasExactMatch,
  size,
  value,
  onSelect,
}) {
  const showCreateOption = creatable && searchTerm.trim() && !hasExactMatch;

  const showEmptyState =
    filteredOptions.length === 0 &&
    (!creatable || !searchTerm.trim() || hasExactMatch);

  const handleSearchKeyDown = (event) => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    if (filteredOptions.length > 0) {
      onSelect(filteredOptions[0].value);
    } else if (creatable && searchTerm.trim()) {
      onSelect(searchTerm.trim());
    }
  };

  return (
    <div
      role="listbox"
      className={`absolute left-0 right-0 z-50 bg-white border border-[#E2E8F0] rounded-xl shadow-2xl overflow-hidden transition-all duration-150 ${
        openUpwards
          ? "bottom-full mb-1.5 animate-in fade-in slide-in-from-bottom-1"
          : "top-full mt-1.5 animate-in fade-in slide-in-from-top-1"
      }`}
    >
      {shouldShowSearch && (
        <SelectSearchInput
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onKeyDown={handleSearchKeyDown}
          placeholder={searchPlaceholder}
        />
      )}

      <div className="max-h-48 sm:max-h-52 overflow-y-auto p-1 scrollbar-thin scrollbar-thumb-slate-200">
        {showCreateOption && (
          <button
            type="button"
            role="option"
            aria-selected={false}
            onClick={() => onSelect(searchTerm.trim())}
            className="w-full text-left p-2 sm:px-3 sm:py-2 text-xs rounded-lg cursor-pointer flex items-center justify-between gap-2 transition-colors bg-blue-50/80 hover:bg-blue-100 text-[#2563EB] font-semibold border border-dashed border-[#2563EB]/40 mb-1.5"
          >
            <span className="truncate">
              + {creatableText} &ldquo;{searchTerm.trim()}&rdquo;
            </span>
            <span className="text-[10px] font-semibold text-[#2563EB] bg-white px-2 py-0.5 rounded-full border border-blue-200 shrink-0">
              Custom
            </span>
          </button>
        )}

        {showEmptyState ? (
          <div className="px-3 py-4 text-xs text-center text-slate-400">
            No matching options found
          </div>
        ) : (
          filteredOptions.map((option, index) => (
            <SelectOption
              key={`${option.value}-${index}`}
              option={option}
              value={value}
              size={size}
              onSelect={onSelect}
            />
          ))
        )}
      </div>
    </div>
  );
}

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
  const [autoUpwards, setAutoUpwards] = useState(false);
  const dropdownRef = useRef(null);
  const selectId = useId();

  const openUpwards =
    isOpen &&
    (dropdownPosition === "top" ||
      (dropdownPosition !== "bottom" && autoUpwards));

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
    setSearchTerm("");
  }, []);

  const handleToggle = useCallback(() => {
    if (!isOpen) {
      setAutoUpwards(computeOpenUpwards(dropdownRef, dropdownPosition));
      setIsOpen(true);
    } else {
      closeDropdown();
    }
  }, [isOpen, dropdownPosition, closeDropdown]);

  useSelectClickOutside(isOpen, dropdownRef, closeDropdown);

  const normalizedOptions = useMemo(
    () => normalizeSelectOptions(options),
    [options]
  );

  const selectedOption = useMemo(
    () => getSelectedOption(normalizedOptions, value, creatable),
    [normalizedOptions, value, creatable]
  );

  const shouldShowSearch = searchable || normalizedOptions.length >= 8;

  const filteredOptions = useMemo(
    () => filterSelectOptions(normalizedOptions, searchTerm),
    [normalizedOptions, searchTerm]
  );

  const hasExactMatch = useMemo(() => {
    if (!searchTerm.trim()) return false;

    const lowerSearch = searchTerm.trim().toLowerCase();
    return normalizedOptions.some(
      (option) => option.label.toLowerCase() === lowerSearch
    );
  }, [normalizedOptions, searchTerm]);

  const handleSelect = useCallback(
    (optionValue) => {
      if (disabled) return;

      if (onChange) onChange(optionValue);

      closeDropdown();
    },
    [disabled, onChange, closeDropdown]
  );

  const hasError = Boolean(resolveErrorMessage(error));

  return (
    <div
      className={`w-full flex flex-col gap-1.5 transition-all ${
        isOpen ? "relative z-30" : "relative z-0"
      } ${className}`}
      ref={dropdownRef}
    >
      <SelectLabel
        htmlFor={selectId}
        label={label}
        required={required}
        labelClassName={labelClassName}
        size={size}
      />

      <SelectTrigger
        id={selectId}
        name={name}
        disabled={disabled}
        isOpen={isOpen}
        onToggle={handleToggle}
        innerLabel={innerLabel}
        size={size}
        buttonClassName={buttonClassName}
        hasError={hasError}
        Icon={Icon}
        selectedOption={selectedOption}
        placeholder={placeholder}
      />

      {isOpen && !disabled && (
        <SelectDropdown
          openUpwards={openUpwards}
          shouldShowSearch={shouldShowSearch}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchPlaceholder={searchPlaceholder}
          filteredOptions={filteredOptions}
          creatable={creatable}
          creatableText={creatableText}
          hasExactMatch={hasExactMatch}
          size={size}
          value={value}
          onSelect={handleSelect}
        />
      )}

      <SelectError error={error} />
    </div>
  );
}
