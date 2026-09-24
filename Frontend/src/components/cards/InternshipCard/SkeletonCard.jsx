import React from "react";

export default function SkeletonCard() {
  return (
    <div className="w-full max-w-[380px] mx-auto bg-[#EAF3FF]/40 border border-[#C1DEFF]/60 rounded-2xl p-4 sm:p-5 flex flex-col min-h-[360px] sm:min-h-[380px] animate-pulse shadow-sm">
      {/* Top logo & Workmode badge */}
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-slate-200/80 rounded-xl"></div>
        <div className="w-16 h-5 bg-slate-200/80 rounded-md"></div>
      </div>

      {/* Managed by / Direct Badge */}*
      <div className="flex items-center gap-1.5 mb-2">
        <div className="w-4 h-4 bg-slate-200/80 rounded-full"></div>
        <div className="w-32 h-3.5 bg-slate-200/80 rounded-md"></div>
      </div>

      {/* Title & Company */}
      <div className="w-10/12 h-6 bg-slate-200/80 rounded-md mb-2"></div>
      <div className="w-6/12 h-4.5 bg-slate-200/80 rounded-md mb-4"></div>

      {/* Divider */}
      <div className="border-t border-[#C1DEFF]/40 my-3"></div>

      {/* Details (Duration, Location, Stipend) */}
      <div className="space-y-3 grow mb-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-200/80 rounded"></div>
          <div className="w-24 h-4 bg-slate-200/80 rounded"></div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-200/80 rounded"></div>
          <div className="w-36 h-4 bg-slate-200/80 rounded"></div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-slate-200/80 rounded"></div>
          <div className="w-28 h-4 bg-slate-200/80 rounded"></div>
        </div>
      </div>

      {/* Explore opportunity CTA */}
      <div className="w-full h-10 bg-slate-200/80 rounded-xl mt-auto"></div>
    </div>
  );
}
