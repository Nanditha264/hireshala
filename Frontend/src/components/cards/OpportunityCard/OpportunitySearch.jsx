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
  tabs
}) {
  return (
    <section className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 -mt-4 sm:-mt-12 mb-7 sm:mb-12">
      <div className="w-full bg-transparent sm:bg-white sm:rounded-2xl sm:shadow-[0_15px_35px_-5px_rgba(1,44,149,0.08)] sm:border sm:border-[#E9F2FF] sm:p-4.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Reusable Search Bar */}
        <div className="w-full sm:flex-1 shadow-[0_8px_30px_rgb(0,0,0,0.06)] sm:shadow-none rounded-lg sm:rounded-none">
          <SearchBar
            value={searchVal}
            onChange={onSearchChange}
            placeholder="Search by role, location, company..."
            className="w-full [&_input]:bg-white sm:[&_input]:bg-[#F8FAFC] [&_input]:border-[#cbd5e1] sm:[&_input]:border-[#E2E8F0] [&_input]:rounded-lg sm:[&_input]:rounded-xl"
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
