import React from "react";
import SearchBar from "../../Common_ui/SearchBar/SearchBar";
import FilterTabs from "../../Common_ui/FilterTabs/FilterTabs";
import { WORK_MODE_TABS } from "../../../constants/constants";

export default function OpportunitySearch({
  searchVal,
  onSearchChange,
  workMode,
  onWorkModeChange,
  type = "internship",
  tabs,
  className,
}) {
  return (
    <section className={`relative z-20 max-w-[1440px] mx-auto px-2.5 sm:px-6 lg:px-8 ${className ? className : "-mt-6 sm:-mt-10 lg:-mt-12 mb-5 sm:mb-8"}`}>
      <div className="w-full bg-white rounded-xl sm:rounded-2xl shadow-[0_10px_30px_-5px_rgba(1,44,149,0.08)] border border-[#E9F2FF] p-2.5 sm:p-4 lg:p-4.5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4">
        
        {/* Reusable Search Bar */}
        <div className="w-full lg:flex-1">
          <SearchBar
            value={searchVal}
            onChange={onSearchChange}
            placeholder="Search by role, location, company..."
            className="w-full [&_input]:bg-[#F8FAFC] [&_input]:border-[#E2E8F0] [&_input]:rounded-lg sm:[&_input]:rounded-xl text-sm"
          />
        </div>

        {/* Reusable Filter Tabs */}
        <FilterTabs
          tabs={tabs || WORK_MODE_TABS}
          activeTab={workMode}
          onChange={onWorkModeChange}
          type={type}
        />

      </div>
    </section>
  );
}
