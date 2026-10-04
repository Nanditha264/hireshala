import React from "react";
import { ArrowRight, Clock, Award } from "lucide-react";

export default function CorporateHeroBanner({ onExplore, onQuestion, onApply }) {
  return (
    <div className="w-full">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold mb-3.5 sm:mb-4 text-slate-500">
        <span className="hover:text-slate-700 transition-colors cursor-pointer">Go Premium</span>
        <span className="text-slate-300">/</span>
        <span className="text-[#0052CC] font-bold">Corporate Launchpad</span>
      </div>

      {/* Main Royal Blue Hero Banner Card */}
      <div className="relative rounded-[24px] sm:rounded-[32px] bg-[#00143D] sm:bg-[#001744] bg-[radial-gradient(circle_at_90%_10%,#3B82F6_0%,#1D4ED8_28%,#001F5C_62%,#000E2E_100%)] p-6 sm:p-9 lg:p-11 xl:p-12 text-white shadow-[0_20px_50px_rgba(0,14,46,0.32)] overflow-hidden">
        {/* Subtle Ambient Radial Highlights */}
        <div className="absolute -top-20 -right-20 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.4)_0%,rgba(59,130,246,0)_70%)] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.25)_0%,rgba(29,78,216,0)_70%)] pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 xl:gap-12">
          {/* Left Column: Heading, Subtitle & Action Buttons */}
          <div className="flex-1 w-full max-w-2xl text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 backdrop-blur-md rounded-full px-3.5 py-1 text-[11px] sm:text-xs font-bold text-white tracking-wider uppercase mb-4 sm:mb-5">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span>HIRESHALA · CORPORATE LAUNCHPAD</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-semibold text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] leading-[1.14] tracking-tight text-white">
              From Fresher to <br className="hidden sm:inline" />
              Work-Ready Professional.
            </h1>

            {/* Description */}
            <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-blue-50/90 leading-relaxed font-normal max-w-xl">
              A structured 12-month experience designed to help freshers build practical skills,
              work on real projects, gain corporate exposure and develop a professional portfolio.
            </p>

            {/* Action Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onExplore}
                className="h-11 sm:h-12 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0052CC] font-bold text-sm sm:text-base px-6 sm:px-7 rounded-full shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer active:scale-98"
              >
                <span>Explore Program</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={onQuestion}
                className="h-11 sm:h-12 inline-flex items-center justify-center gap-2 border border-white/40 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base px-6 sm:px-7 rounded-full backdrop-blur-xs transition-all duration-200 cursor-pointer active:scale-98"
              >
                <span>Have a Question?</span>
              </button>
            </div>
          </div>

          {/* Right Column: Floating White Pricing Card */}
          <div className="w-full lg:w-[350px] xl:w-[370px] shrink-0 bg-white rounded-3xl p-6 sm:p-7 lg:p-8 shadow-[0_20px_50px_rgba(0,18,60,0.22)] text-slate-900 border border-slate-100">
            {/* Top Row: Label & Status */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-slate-400">
                PROGRAM INVESTMENT
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[10px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>ADMISSIONS OPEN</span>
              </span>
            </div>

            {/* Price */}
            <div className="mt-2 font-black text-3xl sm:text-4xl lg:text-[42px] text-[#0052CC] tracking-tight">
              ₹1,20,000
            </div>

            {/* Subtitle */}
            <p className="mt-1 text-xs sm:text-[13px] text-slate-500 leading-normal font-normal">
              Complete 12-month Corporate Launchpad program
            </p>

            {/* Program Highlights Mini Box */}
            {/* <div className="rounded-2xl border border-blue-100 bg-[#F4F8FF] p-3.5 sm:p-4 mt-4 sm:mt-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-700 font-semibold">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-[#0052CC]" /> Duration
                </span>
                <span className="text-[#0052CC] font-bold">12 Months Full-Time</span>
              </div>
              <div className="flex items-center justify-between text-xs text-slate-700 font-semibold">
                <span className="flex items-center gap-1.5 text-slate-500">
                  <Award className="w-3.5 h-3.5 text-[#0052CC]" /> Outcome
                </span>
                <span className="text-slate-800 font-bold">Industry Portfolio</span>
              </div>
            </div> */}

            {/* Apply Now Button */}
            <button
              type="button"
              onClick={onApply}
              className="mt-4 sm:mt-5 w-full h-11 sm:h-12 inline-flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] active:scale-[0.99] text-white font-bold text-sm sm:text-base px-6 rounded-2xl shadow-[0_8px_20px_rgba(0,82,204,0.25)] hover:shadow-[0_10px_25px_rgba(0,82,204,0.35)] transition-all cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Feature Cards directly under Hero Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-4 sm:mt-5">
        <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-2xs hover:border-blue-200/80 transition-colors">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
            12 Months
          </h3>
          <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] text-slate-500 font-normal leading-normal">
            Structured learning & experience
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-2xs hover:border-blue-200/80 transition-colors">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
            Real Projects
          </h3>
          <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] text-slate-500 font-normal leading-normal">
            Practical project exposure
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-2xs hover:border-blue-200/80 transition-colors">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
            Mentorship
          </h3>
          <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] text-slate-500 font-normal leading-normal">
            Guidance from professionals
          </p>
        </div>

        <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-5 sm:p-6 shadow-2xs hover:border-blue-200/80 transition-colors">
          <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
            Career Support
          </h3>
          <p className="mt-1 sm:mt-1.5 text-xs sm:text-[13px] text-slate-500 font-normal leading-normal">
            Support throughout the journey
          </p>
        </div>
      </div>
    </div>
  );
}
