import { useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { resolveErrorMessage } from "./selectUtils";

export function SelectLabel({ label, required, labelClassName = "", size = "default", htmlFor }) {
  if (!label) return null;

  const defaultStyle =
    size === "sm"
      ? "text-xs font-semibold text-slate-800"
      : "text-sm font-bold text-gray-800";

  return (
    <label htmlFor={htmlFor} className={`block select-none ${labelClassName || defaultStyle}`}>
      {label} {required && <span className="text-red-500">*</span>}
    </label>
  );
}

export function SelectSearchInput({
  searchTerm,
  onSearchChange,
  onKeyDown,
  placeholder = "Search options...",
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="p-2 border-b border-slate-100 bg-slate-50/50">
      <div className="relative flex items-center">
        <Search size={15} className="absolute left-3 text-slate-400 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full h-9 pl-9 pr-3 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
        />
      </div>
    </div>
  );
}

export function SelectError({ error }) {
  const message = resolveErrorMessage(error);
  if (!message) return null;

  return (
    <span className="text-xs text-red-500 font-medium mt-0.5">
      {message}
    </span>
  );
}
