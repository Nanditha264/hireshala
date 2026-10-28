import React from "react";

export default function StatsCards({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 font-['Inter',sans-serif]">
      {stats.map((stat) => (
        <div
          key={stat.id || stat.label}
          className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between min-h-[96px]"
        >
          <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-1">
            {stat.label}
          </span>
          <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
            {stat.value}
          </span>
          <span className="text-[11px] text-slate-400 font-normal mt-0.5 block">
            {stat.subtext || "Career assistance enrollments"}
          </span>
        </div>
      ))}
    </div>
  );
}
