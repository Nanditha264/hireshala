import React from "react";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full h-12 pl-12 pr-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-slate-700 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#012C95]/20 focus:border-[#012C95] transition-all text-[15px]"
      />
    </div>
  );
}
