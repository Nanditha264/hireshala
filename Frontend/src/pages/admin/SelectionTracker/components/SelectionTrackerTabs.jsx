import React from "react";
import { SELECTION_TABS } from "../data/mockSelectionData";

export default function SelectionTrackerTabs({ activeTab, onTabChange }) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto scrollbar-none px-6 pt-2">
      {SELECTION_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            id={`tab-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`pb-3 px-3 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer relative ${
              isActive
                ? "text-[#0D6EFD]"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {tab.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0D6EFD] rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
}
