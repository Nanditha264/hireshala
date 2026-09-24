import React from "react";
import { KeyRound, CheckCircle2, XCircle } from "lucide-react";

const AccessLevelCard = () => {
    return (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs">
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EEF4FF] text-[#0052D4] flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5 text-[#0052D4]" />
                </div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Access Level
                </h2>
            </div>

            <div className="mt-4">
                <span className="text-xs font-semibold text-slate-400 block mb-1.5">
                    Clearance
                </span>
                <span className="bg-[#0052D4] text-white font-bold text-xs px-4 py-1.5 rounded-full inline-block shadow-2xs">
                    Level 4 - Super Admin
                </span>

                <div className="border-t border-slate-100 my-4"></div>

                <span className="text-xs font-bold text-slate-500 block mb-3">
                    Managed Modules
                </span>

                <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5 text-slate-700 font-semibold text-xs sm:text-sm">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#0052D4]" />
                        <span>User Management</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-700 font-semibold text-xs sm:text-sm">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#0052D4]" />
                        <span>Job Moderation</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-700 font-semibold text-xs sm:text-sm">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#0052D4]" />
                        <span>Payment Gateway</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-slate-400 font-normal text-xs sm:text-sm">
                        <XCircle className="w-4.5 h-4.5 text-slate-400" />
                        <span>System Config (Read-only)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AccessLevelCard;
