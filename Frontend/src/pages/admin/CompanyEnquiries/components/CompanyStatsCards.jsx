import React from "react";

export default function CompanyStatsCards({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
        >
          {/* Top Row: Title */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
              {stat.label}
            </span>
          </div>

          {/* Value */}
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {stat.value}
            </span>
          </div>

          {/* Subtext */}
          <p className="text-[11px] text-[#94A3B8] font-medium mt-1">
            {stat.subtext}
          </p>
        </div>
      ))}
    </div>
  );
}
