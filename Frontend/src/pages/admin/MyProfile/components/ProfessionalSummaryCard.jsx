import React from "react";
import { Briefcase, Pencil } from "lucide-react";

const PROFESSIONAL_SUMMARY = [
    {
        id: 1,
        title: "Senior ML Engineer",
        company: "Microsoft",
        duration: "Aug 2024 - Currently Working On",
        type: "Full-Time",
    },
    {
        id: 2,
        title: "ML Engineer",
        company: "Google",
        duration: "2 Months",
        type: "Internship",
    },
];

const ProfessionalSummaryCard = () => {
    return (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#EEF4FF] text-[#0052D4] flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5 text-[#0052D4]" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                        Professional Summary
                    </h2>
                </div>

                <button
                    type="button"
                    className="w-[82px] h-[30px] rounded-[6px] border border-[#2563EB] text-[#2563EB] font-medium text-sm py-[4px] px-[12px] flex items-center justify-center gap-1.5 transition-all cursor-default"
                >
                    <Pencil className="w-3.5 h-3.5 text-[#2563EB] stroke-[2.2]" />
                    <span>Edit</span>
                </button>
            </div>

            {/* Timeline List */}
            <div className="mt-5 relative pl-4 space-y-6">
                {/* Vertical Line */}
                <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-[#10B981]"></div>

                {PROFESSIONAL_SUMMARY.map((item) => (
                    <div key={item.id} className="relative flex items-start gap-4">
                        {/* Green Timeline Dot */}
                        <div className="w-3.5 h-3.5 rounded-full bg-[#10B981] border-2 border-white ring-2 ring-[#10B981]/20 shrink-0 mt-1 relative z-10"></div>
                        <div>
                            <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] leading-snug">
                                {item.title}
                            </h3>
                            <p className="text-xs sm:text-[13px] text-slate-500 font-medium mt-0.5">
                                {item.company} • {item.duration} • {item.type}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProfessionalSummaryCard;
