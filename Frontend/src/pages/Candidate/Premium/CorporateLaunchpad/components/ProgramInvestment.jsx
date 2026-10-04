import React from "react";
import { ArrowRight } from "lucide-react";

export default function ProgramInvestment({ onEnroll }) {
  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="font-hanken text-[#0052CC] font-bold text-xs sm:text-[13px] tracking-wider uppercase block">
          PROGRAM INVESTMENT
        </span>
        <h2 className="font-hanken text-xl font-bold leading-snug text-[#0F172A] sm:text-3xl mt-1.5">
          One program. Twelve months of development.
        </h2>
        <p className="font-hanken text-xs leading-relaxed text-[#64748B] sm:text-base max-w-3xl mt-2">
          Invest ₹1,20,000 in a structured experience focused on practical learning, projects,
          professional exposure and career development.
        </p>
      </div>

      {/* Pricing Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-9 shadow-2xs mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-blue-200 transition-all duration-200">
        <div>
          <span className="font-hanken text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-slate-400 block mb-1">
            FULL PROGRAM INVESTMENT
          </span>
          <div className="font-hanken font-extrabold text-3xl sm:text-4xl lg:text-[40px] text-[#0052CC] tracking-tight">
            ₹1,20,000
          </div>
          <p className="font-hanken mt-1 text-xs sm:text-sm text-slate-500 font-medium">
            12-month Corporate Launchpad
          </p>
        </div>

        <button
          type="button"
          onClick={onEnroll}
          className="font-hanken h-12 inline-flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] active:scale-98 text-white font-bold text-sm sm:text-base px-7 rounded-xl shadow-[0_4px_15px_rgba(0,82,204,0.2)] hover:shadow-[0_6px_20px_rgba(0,82,204,0.3)] transition-all cursor-pointer shrink-0"
        >
          <span>Ask About Enrollment</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
