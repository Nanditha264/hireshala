import React, { useState } from "react";
import { Hourglass, CheckCircle2, UserPlus, Calendar, ChevronDown } from "lucide-react";
import { ACCOUNT_OVERVIEW_METRICS } from "../data/studentMockData";

const AccountOverviewCard = () => {
    const [timeframe, setTimeframe] = useState("Today");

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
                <div className="flex items-center gap-2 sm:gap-3 md:-ml-8 lg:-ml-12">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#E0F2FE] text-[#2563EB] flex items-center justify-center shrink-0">
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                    </div>
                    <div className="relative inline-flex items-center border border-slate-300 rounded-xl px-2.5 sm:px-3.5 py-1.5 sm:py-2 bg-white text-[11px] sm:text-xs text-slate-700 font-medium cursor-pointer shadow-2xs hover:border-slate-400">
                        <select
                            value={timeframe}
                            onChange={(e) => setTimeframe(e.target.value)}
                            className="appearance-none bg-transparent outline-none pr-5 sm:pr-6 font-bold text-slate-800 cursor-pointer"
                        >
                            <option value="Today">Today</option>
                            <option value="This Week">This Week</option>
                            <option value="This Month">This Month</option>
                            <option value="All Time">All Time</option>
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 sm:right-2.5 pointer-events-none" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccountOverviewCard;
