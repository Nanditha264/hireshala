import React from "react";

export default function FilterTabs({
  tabs = [],
  activeTab = "",
  onChange,
  type = "internship",
  className = "",
}) {
  return (
    <div className={`flex flex-nowrap sm:flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2.5 w-full sm:w-auto ${className}`}>
      {tabs.map((mode) => {
        const isActive = (mode === "All" && activeTab === "All") || (activeTab.toLowerCase() === mode.toLowerCase());
        let displayMode = mode;
        if (mode === "All") {
          displayMode = type === "job" ? "All Jobs" : "All Internships";
        }
        return (
          <button
            key={mode}
            onClick={() => onChange(mode)}
            className={`flex-1 sm:flex-none sm:min-w-[100px] h-8 sm:h-10 px-2.5 sm:px-4 rounded-md sm:rounded-[8px] text-[11px] sm:text-[13px] font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
              isActive
                ? "text-white bg-[#012C95] border border-[#012C95] sm:text-[#2563EB] sm:bg-[#F0F4FF] sm:border-transparent"
                : "text-slate-500 bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC]"
            }`}
          >
            {displayMode}
          </button>
        );
      })}
    </div>
  );
}
