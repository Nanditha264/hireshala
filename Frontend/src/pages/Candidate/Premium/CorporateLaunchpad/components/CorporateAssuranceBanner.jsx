import React from "react";
import { ShieldCheck, CheckCircle2, Building2, TrendingUp, Briefcase } from "lucide-react";

export default function CorporateAssuranceBanner() {
  const highlights = [
    {
      icon: CheckCircle2,
      title: "Real Project",
    },
    {
      icon: Building2,
      title: "Corporate Exposure",
    },
    {
      icon: TrendingUp,
      title: "In Demand Skills",
    },
    {
      icon: Briefcase,
      title: "Career Growth",
    },
  ];

  return (
    <div className="relative rounded-[24px] sm:rounded-3xl bg-[#00143D] sm:bg-[#001744] bg-[radial-gradient(circle_at_90%_10%,#3B82F6_0%,#1D4ED8_28%,#001F5C_62%,#000E2E_100%)] p-6 sm:p-9 lg:p-11 xl:p-12 text-white shadow-[0_20px_50px_rgba(0,14,46,0.32)] overflow-hidden text-center">
      {/* Subtle Ambient Radial Highlights */}
      <div className="absolute -top-20 -right-20 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.35)_0%,rgba(59,130,246,0)_70%)] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.25)_0%,rgba(29,78,216,0)_70%)] pointer-events-none" />

      <div className="relative z-10">
        {/* Top Gold Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-400/50 bg-amber-400/10 backdrop-blur-md text-amber-200 text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-4 sm:mb-5">
          <ShieldCheck className="w-4 h-4 text-amber-300 stroke-[2.2]" />
          <span>TRUSTED BY STUDENTS PREFERRED BY COMPANIES.</span>
        </div>

        {/* Main Title with Yellow Accent */}
        <h2 className="font-bold text-2xl sm:text-3xl lg:text-[40px] text-white tracking-tight leading-tight">
          Are You A <span className="text-[#FBBF24]">Fresher ?</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-blue-50/90 leading-relaxed max-w-2xl mx-auto font-normal">
          Struggling to land your first job? No Problem. Enroll in the Corporate Launchpad Program
          and work with our trusted industry partners.
        </p>

        {/* 4 Feature Pills / Cards inside */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5 mt-7 sm:mt-9">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white p-4 sm:p-5 shadow-sm text-left flex items-center gap-3.5 text-slate-900 border border-slate-100 hover:shadow-md transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#0052CC] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
