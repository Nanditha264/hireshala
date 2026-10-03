import React from "react";
import { Sparkles, FolderGit2, Users2, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="text-center max-w-5xl mx-auto px-4 pt-6 sm:pt-10 lg:pt-12 select-none">
      {/* High-trust Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-200/80 bg-blue-50/80 text-[#0046BD] text-xs sm:text-sm font-semibold shadow-xs">
        <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
        <span>Bridging Potential &amp; Real Industry Exposure</span>
      </div>

      {/* Main Heading */}
      <h1 className="mt-4 sm:mt-6 font-extrabold text-center text-[#0A2472] text-3xl sm:text-5xl lg:text-[58px] leading-[1.2] lg:leading-[1.18] tracking-tight max-w-4xl mx-auto">
        Real Outcomes Come From{" "}
        <span className="block sm:inline text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500">
          Real Work Exposure
        </span>
      </h1>

      {/* Description */}
      <p className="mt-3.5 sm:mt-5 font-normal text-center text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
        HireShala is India's most focused internship and mentorship ecosystem,
        designed to transform academic learning into industry success through
        hands-on projects and verified professional opportunities.
      </p>

      {/* 3 Quick Value Highlights */}
      <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-xs sm:text-sm font-semibold text-slate-700">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 shadow-2xs">
          <FolderGit2 className="w-4 h-4 text-[#0046BD]" />
          <span>Live Production Projects</span>
        </span>
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 shadow-2xs">
          <Users2 className="w-4 h-4 text-indigo-600" />
          <span>1-on-1 Expert Mentorship</span>
        </span>
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 shadow-2xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>100% Placement Support</span>
        </span>
      </div>
    </section>
  );
}