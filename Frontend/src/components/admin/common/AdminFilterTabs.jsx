import React, { memo } from "react";

function AdminFilterTabsComponent({
  tabs = [],
  activeTab,
  onTabChange,
  className = "",
}) {
  if (!tabs || tabs.length === 0) return null;

  return (
    <div
      className={`flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none ${className}`}
    >
      {tabs.map((tab) => {
        const tabId = typeof tab === "object" ? tab.id || tab.value || tab.label : tab;
        const tabLabel = typeof tab === "object" ? tab.label || tab.name || tab.id : tab;
        const count = typeof tab === "object" ? tab.count : undefined;
        const isActive = activeTab === tabId;

        return (
          <button
            key={tabId}
            type="button"
            onClick={() => onTabChange && onTabChange(tabId)}
            className={`px-3 py-1 rounded-lg text-xs whitespace-nowrap transition-colors cursor-pointer ${
              isActive
                ? "bg-[#005DF6] text-white font-medium shadow-2xs"
                : "bg-white text-slate-500 border border-slate-200/80 hover:bg-slate-50 hover:text-slate-700 font-normal"
            }`}
          >
            <span>{tabLabel}</span>
            {count !== undefined && (
              <span
                className={`ml-1 text-[11px] ${
                  isActive ? "text-blue-100" : "text-slate-400"
                }`}
              >
                ({count})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const AdminFilterTabs = memo(AdminFilterTabsComponent);
export default AdminFilterTabs;
