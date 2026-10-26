import React from "react";

export default function FilterTabs({
  activeTab = "All",
  onTabChange,
  counts = {},
}) {
  const tabs = [
    { id: "All", label: "All", count: counts.All ?? 900 },
    { id: "1 Month", label: "1 Month", count: counts["1 Month"] ?? 210 },
    { id: "3 Months", label: "3 Months", count: counts["3 Months"] ?? 180 },
    { id: "6 Months", label: "6 Months", count: counts["6 Months"] ?? 160 },
    { id: "1 Year", label: "1 Year", count: counts["1 Year"] ?? 150 },
    { id: "Active", label: "Active", count: counts.Active ?? 820 },
    { id: "Expired", label: "Expired", count: counts.Expired ?? 80 },
  ];

  return (
    <div className="w-full mt-6 rounded-xl border border-[#DCE3EC] bg-white p-1 shadow-2xs overflow-x-auto scrollbar-none">
      <div className="flex items-center min-w-max">
        {tabs.map((tab, idx) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`
                flex-1 text-center py-2 px-3 sm:px-5 text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer
                ${
                  isActive
                    ? "bg-[#165DF5] text-white font-semibold rounded-lg shadow-xs"
                    : "text-[#475569] hover:text-[#0F172A] hover:bg-slate-50 rounded-lg"
                }
                ${
                  !isActive && idx > 0 && activeTab !== tabs[idx - 1]?.id
                    ? "border-l border-[#E2E8F0]"
                    : ""
                }
              `}
            >
              <span>{tab.label}</span>{" "}
              <span className={isActive ? "text-blue-100" : "text-[#64748B]"}>
                ({tab.count})
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
