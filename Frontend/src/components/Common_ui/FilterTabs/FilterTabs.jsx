

export default function FilterTabs({
  tabs = [],
  activeTab = "",
  onChange,
  type = "internship",
  className = "",
}) {
  return (
    <div className={`flex items-center overflow-x-auto hide-scrollbar sm:flex-wrap gap-1.5 sm:gap-2.5 w-full sm:w-auto pb-1 sm:pb-0 ${className}`}>
      {tabs.map((mode) => {
        const isActive = (mode === "All" && activeTab === "All") || (activeTab.toLowerCase() === mode.toLowerCase());
        let displayMode = mode;
        const hasSpecificAll = tabs.some(
          (t) => t === "All Internships" || t === "All Jobs" || t === "All Opportunities"
        );
        if (mode === "All" && !hasSpecificAll) {
          displayMode = type === "job" ? "All Jobs" : "All Internships";
        }
        return (
          <button
            key={mode}
            type="button"
            onClick={() => onChange(mode)}
            className={`shrink-0 sm:shrink sm:min-w-[90px] h-8.5 sm:h-10 px-3 sm:px-4 rounded-lg text-[12px] sm:text-[13px] font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
              isActive
                ? "text-white bg-[#012C95] shadow-sm sm:text-[#2563EB] sm:bg-[#F0F4FF] sm:border-transparent"
                : "text-slate-600 bg-white sm:bg-slate-50 border border-[#E2E8F0] hover:bg-[#F8FAFC]"
            }`}
          >
            {displayMode}
          </button>
        );
      })}
    </div>
  );
}
