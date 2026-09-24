import React from "react";
import { BarChart3, TrendingUp, Clock, UserPlus } from "lucide-react";

const PlatformOverviewCard = () => {
    return (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EEF4FF] text-[#0052D4] flex items-center justify-center shrink-0">
                    <BarChart3 className="w-5 h-5 text-[#0052D4]" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Platform Overview
                </h2>
            </div>

            {/* 3 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-5">
                {/* Card 1: Active Users */}
                <div className="bg-[#EEF4FF] rounded-2xl p-4 border border-[#D0E2FF]/70">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        ACTIVE USERS
                    </span>
                    <span className="text-2xl sm:text-[26px] font-extrabold text-[#002B70] mt-1 block tracking-tight">
                        12,450
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#0052D4] mt-2">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+5.2% this week</span>
                    </div>
                </div>

                {/* Card 2: Pending Jobs */}
                <div className="bg-[#EEF4FF] rounded-2xl p-4 border border-[#D0E2FF]/70">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        PENDING JOBS
                    </span>
                    <span className="text-2xl sm:text-[26px] font-extrabold text-[#002B70] mt-1 block tracking-tight">
                        84
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#DC2626] mt-2">
                        <Clock className="w-3.5 h-3.5 text-[#DC2626]" />
                        <span>Needs review</span>
                    </div>
                </div>

                {/* Card 3: New Recruiters */}
                <div className="bg-[#EEF4FF] rounded-2xl p-4 border border-[#D0E2FF]/70">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        NEW RECRUITERS
                    </span>
                    <span className="text-2xl sm:text-[26px] font-extrabold text-[#002B70] mt-1 block tracking-tight">
                        32
                    </span>
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-[#2563EB] mt-2">
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Last 7 days</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlatformOverviewCard;
