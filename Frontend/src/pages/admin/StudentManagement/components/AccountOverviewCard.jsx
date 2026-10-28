import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { ACCOUNT_OVERVIEW_METRICS } from "../data/studentMockData";

const TIMEFRAME_OPTIONS = ["Today", "This Week", "This Month", "All Time"];

const AccountOverviewCard = () => {
  const [timeframe, setTimeframe] = useState("Today");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs font-['Inter',sans-serif]">
      <h2 className="text-base sm:text-lg font-normal text-slate-800 mb-3 sm:mb-6">
        Account Overview
      </h2>

      <div className="flex flex-row flex-wrap md:flex-nowrap items-center justify-between gap-y-4 gap-x-4 sm:gap-6">
        {/* Incomplete Profile */}
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-semibold text-slate-800">
            Incomplete Profile
          </span>
          <span className="text-lg sm:text-[21px] font-bold tracking-tight leading-none text-amber-500 mt-2">
            {ACCOUNT_OVERVIEW_METRICS.incompleteProfileCount}
          </span>
        </div>

        {/* Vertical Divider 1 */}
        <div className="w-0.5 h-8 sm:h-10 bg-slate-200 shrink-0 self-center" />

        {/* Complete Profile */}
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-semibold text-slate-800">
            Complete Profile
          </span>
          <span className="text-lg sm:text-[21px] font-bold tracking-tight leading-none text-emerald-600 mt-2">
            {ACCOUNT_OVERVIEW_METRICS.completeProfileCount}
          </span>
        </div>

        {/* Vertical Divider 2 */}
        <div className="hidden sm:block w-0.5 h-8 sm:h-10 bg-slate-200 shrink-0 self-center" />

        {/* New Candidates Today */}
        <div className="flex flex-col">
          <span className="text-xs sm:text-sm font-semibold text-slate-800">
            New Candidates Today
          </span>
          <span className="text-lg sm:text-[21px] font-bold tracking-tight leading-none text-rose-500 mt-2">
            {ACCOUNT_OVERVIEW_METRICS.newCandidatesTodayCount}
          </span>
        </div>

        {/* Vertical Divider 3 */}
        <div className="hidden sm:block w-0.5 h-8 sm:h-10 bg-slate-200 shrink-0 self-center" />

        {/* Timeframe Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex items-center justify-between gap-2 border border-slate-300 rounded-xl px-3 sm:px-3.5 py-1.5 sm:py-2 bg-white text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs hover:border-[#2563EB] hover:ring-2 hover:ring-[#2563EB]/15 transition-all cursor-pointer min-w-[110px] sm:min-w-[130px]"
          >
            <span>{timeframe}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#2563EB]" : ""}`} />
          </button>

          {isOpen && (
            <div className="absolute right-0 top-[calc(100%+6px)] z-50 w-[140px] sm:w-[150px] bg-white border border-slate-200 rounded-xl shadow-xl py-1 overflow-hidden animate-in fade-in duration-150">
              {TIMEFRAME_OPTIONS.map((option) => {
                const isSelected = timeframe === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setTimeframe(option);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors text-left cursor-pointer ${
                      isSelected
                        ? "bg-blue-50/80 text-[#2563EB] font-bold"
                        : "text-slate-700 hover:bg-slate-50 font-medium"
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#2563EB]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccountOverviewCard;
