import React from "react";
import { ArrowRight } from "lucide-react";

export default function CorporateHeroBanner({ onExplore, onQuestion, onApply }) {
  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="font-hanken flex items-center gap-1.5 text-xs font-medium mb-3 text-slate-500">
        <span className="hover:text-slate-700 transition-colors cursor-pointer">Go Premium</span>
        <span className="text-slate-300">/</span>
        <span className="text-[#0052CC] font-semibold">Corporate Launchpad</span>
      </div>

      {/* Main Royal Blue Hero Banner Card */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-[#00143D] sm:bg-[#001744] bg-[radial-gradient(circle_at_90%_10%,#3B82F6_0%,#1D4ED8_28%,#001F5C_62%,#000E2E_100%)] p-6 sm:p-8 lg:p-10 text-white shadow-lg overflow-hidden">
        {/* Subtle Ambient Radial Highlights */}
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35)_0%,rgba(59,130,246,0)_70%)] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.2)_0%,rgba(29,78,216,0)_70%)] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
          {/* Left Column: Heading, Subtitle & Action Buttons */}
          <div className="flex-1 w-full max-w-xl text-left">
            {/* Pill Badge */}
            <div className="font-hanken inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md rounded-full px-3 py-1 text-[10px] sm:text-[11px] font-semibold text-white tracking-wider uppercase mb-3.5 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span>HIRESHALA · CORPORATE LAUNCHPAD</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-hanken font-semibold text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] leading-tight tracking-tight text-white">
              Move from fresher to <br className="hidden lg:inline" />
              work-ready professional.
            </h1>

            {/* Description */}
            <p className="font-hanken mt-2.5 sm:mt-3 text-xs sm:text-sm text-blue-50/90 leading-relaxed font-normal max-w-lg">
              A structured 12-month program for freshers who want practical skills, real project experience, professional guidance and deployment to a HireShala partner company.
            </p>

            {/* Action Buttons */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onApply}
                className="font-hanken h-10 sm:h-11 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0052CC] font-semibold text-xs sm:text-sm px-5 sm:px-6 rounded-full shadow-sm hover:shadow transition-all duration-150 cursor-pointer active:scale-98"
              >
                <span>Register Now</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={onQuestion}
                className="font-hanken h-10 sm:h-11 inline-flex items-center justify-center gap-2 border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-xs sm:text-sm px-5 sm:px-6 rounded-full backdrop-blur-xs transition-all duration-150 cursor-pointer active:scale-98"
              >
                <span>Help & Enquiry</span>
              </button>
            </div>
          </div>

          {/* Right Column: Floating White Pricing Card */}
          <div className="w-full lg:w-[350px] xl:w-[360px] shrink-0 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-xl text-slate-900 border border-slate-100">
            {/* Top Row: Label */}
            <span className="font-hanken text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-slate-400 block">
              TOTAL PROGRAM FEE
            </span>

            {/* Price */}
            <div className="font-hanken mt-1.5 font-bold text-2xl sm:text-3xl lg:text-[34px] text-slate-900 tracking-tight leading-none">
              ₹1,20,000
            </div>

            {/* Subtitle */}
            <p className="font-hanken mt-1.5 text-xs text-slate-500 font-normal">
              Complete 12-month program
            </p>

            {/* Divider */}
            <div className="border-t border-slate-100 my-4" />

            {/* Checklist items */}
            <div className="space-y-2.5 font-hanken text-xs sm:text-[13px] text-slate-600 font-normal">
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>Register first for ₹1,000</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>₹1,000 deducted from the total fee</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>Remaining program fee: ₹1,19,000</span>
              </div>
            </div>

            {/* Start Your Registration Inner Card */}
            <div className="mt-4 rounded-xl bg-[#F8FAFC] border border-slate-200/60 p-3.5 sm:p-4">
              <span className="font-hanken text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
                START YOUR REGISTRATION
              </span>
              <div className="font-hanken mt-1 font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">
                ₹1,000
              </div>
              <p className="font-hanken mt-0.5 text-[11px] text-slate-500 font-normal">
                Paid first · Adjusted against the total program fee
              </p>
            </div>

            {/* Begin Registration Button */}
            <button
              type="button"
              onClick={onApply}
              className="font-hanken mt-4 w-full h-11 inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm px-5 rounded-xl shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:shadow-[0_6px_16px_rgba(37,99,235,0.3)] transition-all cursor-pointer"
            >
              <span>Begin Registration</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
