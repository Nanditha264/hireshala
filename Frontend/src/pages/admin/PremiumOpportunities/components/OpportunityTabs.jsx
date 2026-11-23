import { memo } from "react";

const OpportunityTabs = ({ activeTab = "All", onTabChange }) => {
  const tabs = [
    { id: "All", label: "All Opportunities" },
    { id: "Job", label: "Jobs" },
    { id: "Internship", label: "Internships" },
  ];

  return (
    <div className="flex items-center gap-1.5 sm:gap-2 select-none font-['Inter',sans-serif]">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer ${
              isActive
                ? "bg-[#EFF6FF] text-[#2563EB] font-bold shadow-2xs"
                : "text-slate-600 hover:text-slate-900 font-medium hover:bg-slate-100/60"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};

export default memo(OpportunityTabs);

