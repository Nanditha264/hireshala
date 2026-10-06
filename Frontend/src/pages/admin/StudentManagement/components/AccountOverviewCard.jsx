import React, { useState, useRef, useEffect } from "react";
import { Hourglass, CheckCircle2, UserPlus, Calendar, ChevronDown, Check } from "lucide-react";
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
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs">
            <h2 className="text-base sm:text-lg font-normal text-slate-800 mb-3 sm:mb-6">
                Account Overview
            </h2>

            <div className="flex flex-row flex-wrap md:flex-nowrap items-center justify-between gap-y-4 gap-x-2 sm:gap-4">
                {/* Incomplete Profile */}
                <div className="flex items-center gap-2 sm:gap-3.5">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FEF9C3] text-[#CA8A04] flex items-center justify-center shrink-0">
                        <Hourglass className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 stroke-[2]" />
                    </div>
                    <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-tight">
                            Incomplete Profile
                        </p>
                        <h4 className="text-base sm:text-xl font-semibold text-slate-900 mt-0.5">
                            {ACCOUNT_OVERVIEW_METRICS.incompleteProfileCount}
                        </h4>
                    </div>
                </div>

                {/* Vertical Divider 1 */}
                <div className="w-0.5 h-8 sm:h-10 bg-slate-300 shrink-0 self-center" />

                {/* Complete Profile */}
                <div className="flex items-center gap-2 sm:gap-3.5">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 stroke-[2]" />
                    </div>
                    <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-tight">
                            Complete Profile
                        </p>
                        <h4 className="text-base sm:text-xl font-semibold text-slate-900 mt-0.5">
                            {ACCOUNT_OVERVIEW_METRICS.completeProfileCount}
                        </h4>
                    </div>
                </div>

                {/* Vertical Divider 2 */}
                <div className="hidden sm:block w-0.5 h-8 sm:h-10 bg-slate-300 shrink-0 self-center" />

                {/* New Candidates Today */}
                <div className="flex items-center gap-2 sm:gap-3.5">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FEE2E2] text-[#EF4444] flex items-center justify-center shrink-0">
                        <UserPlus className="w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 stroke-[2]" />
                    </div>
                    <div>
                        <p className="text-[10px] sm:text-xs font-semibold text-slate-500 leading-tight">
                            New Candidates Today
                        </p>
                        <h4 className="text-base sm:text-xl font-semibold text-slate-900 mt-0.5">
                            {ACCOUNT_OVERVIEW_METRICS.newCandidatesTodayCount}
                        </h4>
                    </div>
                </div>

                {/* Vertical Divider 3 */}
                <div className="hidden sm:block w-0.5 h-8 sm:h-10 bg-slate-300 shrink-0 self-center" />

                {/* Timeframe Dropdown */}
                <div className="flex items-center gap-2 sm:gap-3 md:-ml-8 lg:-ml-12 relative" ref={dropdownRef}>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#E0F2FE] text-[#2563EB] flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                    </div>
                    <div className="relative">
                        <button
                            type="button"
                            onClick={() => setIsOpen((prev) => !prev)}
                            className="flex items-center justify-between gap-2 border border-slate-300 rounded-xl px-3 sm:px-3.5 py-1.5 sm:py-2 bg-white text-xs sm:text-sm font-bold text-slate-800 shadow-2xs hover:border-[#2563EB] hover:ring-2 hover:ring-[#2563EB]/15 transition-all cursor-pointer min-w-[110px] sm:min-w-[130px]"
                        >
                            <span>{timeframe}</span>
                            <ChevronDown className={`w-3.5 h-3.5 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#2563EB]" : ""}`} />
                        </button>

                        {isOpen && (
                            <div className="absolute right-0 sm:left-0 top-[calc(100%+6px)] z-50 w-[140px] sm:w-[150px] bg-white border border-slate-200 rounded-xl shadow-xl py-1 overflow-hidden animate-in fade-in duration-150">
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
                                            className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm font-semibold flex items-center justify-between transition-colors ${
                                                isSelected ? "bg-blue-50 text-[#2563EB]" : "text-slate-700 hover:bg-slate-50"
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
        </div>
    );
};

export default AccountOverviewCard;
