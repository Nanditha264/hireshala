import React from "react";
import { ArrowRight } from "lucide-react";

export default function CorporateCtaBar({ onTalk }) {
  return (
    <div className="relative rounded-[24px] sm:rounded-3xl bg-[#00143D] sm:bg-[#001744] bg-[radial-gradient(circle_at_90%_10%,#3B82F6_0%,#1D4ED8_28%,#001F5C_62%,#000E2E_100%)] p-6 sm:p-8 lg:p-10 text-white shadow-[0_16px_45px_rgba(0,14,46,0.28)] overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      {/* Subtle Ambient Radial Highlight */}
      <div className="absolute -top-16 -right-16 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35)_0%,rgba(59,130,246,0)_70%)] pointer-events-none" />

      <div className="relative z-10 min-w-0">
        <h2 className="font-hanken font-bold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight leading-tight">
          Ready to build real experience?
        </h2>
        <p className="font-hanken mt-1.5 sm:mt-2 text-xs sm:text-sm text-blue-50/90 leading-relaxed font-normal">
          Start your 12-month Corporate Launchpad journey with HireShala.
        </p>
      </div>

      <div className="relative z-10 shrink-0">
        <button
          type="button"
          onClick={onTalk}
          className="font-hanken h-11 sm:h-12 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0052CC] font-bold text-xs sm:text-sm px-6 sm:px-7 rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-98 cursor-pointer select-none whitespace-nowrap"
        >
          <span>Talk to HireShala</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
