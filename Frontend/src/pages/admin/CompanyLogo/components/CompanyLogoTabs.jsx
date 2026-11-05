import React from "react";

export default function CompanyLogoTabs({ activeTab, onTabChange }) {
  const tabs = [
    { id: "website-logo", label: "Website Logo" },
    { id: "company-list", label: "Company List" },
    { id: "not-list", label: "Not List" },
  ];

  return (
    <div className="flex items-center gap-2 mb-6">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            id={`tab-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-all cursor-pointer select-none ${
              isActive
                ? "bg-[#165DF5] text-white shadow-xs"
                : "text-slate-700 hover:bg-slate-100 bg-[#E8EEF5]/70 hover:text-slate-900"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
