import React from "react";

export default function EnrollFilterTabs({
  activeTab = "All",
  onTabChange,
  counts = {},
}) {
  const tabs = [
    { id: "All", label: "All", count: counts.All || "1,248" },
    { id: "Selected", label: "Selected", count: counts.Selected || "642" },
    { id: "Pending", label: "Pending", count: counts.Pending || "428" },
    { id: "Refund", label: "Refund", count: counts.Refund || "178" },
  ];

  return (
    <div className="w-full mt-6 rounded-xl border border-[#DCE3EC] bg-white p-1.5 shadow-2xs overflow-x-auto scrollbar-none">
      <div className="flex items-center gap-2 min-w-max">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`
                py-2 px-5 sm:px-7 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 flex items-center gap-2.5 cursor-pointer
                ${
                  isActive
                    ? "bg-[#165DF5] text-white font-semibold shadow-xs"
                    : "text-[#475569] hover:text-[#0F172A] hover:bg-slate-50"
                }
              `}
            >
              <span>{tab.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-semibold transition-all ${
                  isActive
                    ? "bg-[#0D44B8] text-white"
                    : "bg-[#0F172A] text-white"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
