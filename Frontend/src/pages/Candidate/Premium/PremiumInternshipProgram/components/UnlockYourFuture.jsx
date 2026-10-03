import React from "react";
import { ArrowRight, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";
import { PREMIUM_FEATURES } from "../constants/programContent";

export default function UnlockYourFuture({ onApply, isSidebarOpen = true }) {
  return (
    <section className="w-full bg-white py-10 sm:py-14 select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#0046BD] text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
            <span>Investment in Your Career</span>
          </div>
          <h3 className="font-extrabold text-[#0046BD] text-2xl sm:text-3xl lg:text-4xl tracking-tight">
            Unlock Your Future
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            One simple package with everything you need to break into tech
          </p>
        </div>

        {/* Pricing Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#00174B] via-[#0A2472] to-[#001438] text-white p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_rgba(0,23,75,0.25)] border-2 border-amber-400/60 overflow-hidden">
          {/* Subtle Ambient Light */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            
            {/* Price Column */}
            <div className="shrink-0 flex flex-col items-start border-b lg:border-b-0 lg:border-r border-white/10 pb-5 lg:pb-0 lg:pr-8">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 font-bold text-[11px] tracking-wider uppercase">
                <Sparkles className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>PREMIUM ACCESS</span>
              </span>
              <div className="mt-2 font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
                ₹10,000
              </div>
              <p className="mt-1.5 text-xs text-blue-200/80 font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Refund if not placed in 30 days</span>
              </p>
            </div>

            {/* Features Checklist */}
            <div className="grow grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              {PREMIUM_FEATURES.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-300 stroke-[2.5]" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="shrink-0 flex items-center pt-2 lg:pt-0">
              <button
                type="button"
                onClick={onApply}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-black text-sm sm:text-base px-7 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}