import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";

/**
 * PageHeader — "Post an Opportunity" heading, subtitle, and Jobs/Internships tab switcher.
 *
 * Props:
 *  - activeTab: 'jobs' | 'internship'
 *  - subtitle: string shown below the heading
 *  - onTabChange: (tab: 'jobs' | 'internship') => void
 *  - showTabs: boolean (default true)
 */
const PageHeader = ({ activeTab = "jobs", subtitle, onTabChange, showTabs = true }) => {
  const isJob = activeTab === "jobs" || activeTab === "job";
  const isInternship = activeTab === "internship" || activeTab === "internships";

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
      <div className="w-full sm:w-auto">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Post an Opportunity</h1>
        <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">{subtitle}</p>
      </div>
      {showTabs && (
        <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80 gap-1 shadow-2xs w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onTabChange && onTabChange("jobs")}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
              isJob
                ? "bg-[#003996] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
            }`}
          >
            <Briefcase size={15} />
            <span>Job</span>
          </button>
          <button
            type="button"
            onClick={() => onTabChange && onTabChange("internship")}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
              isInternship
                ? "bg-[#003996] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
            }`}
          >
            <GraduationCap size={16} />
            <span>Internship</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default PageHeader;

