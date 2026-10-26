import React from "react";

export default function StatsCards({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {stats.map((stat) => (
        <div
          key={stat.id || stat.label}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-center min-h-[105px]"
        >
          <span className="text-xs sm:text-sm font-medium text-[#475569]">
            {stat.label}
          </span>
          <span className="text-2xl sm:text-[32px] font-bold text-[#1D4ED8] tracking-tight mt-2 leading-none">
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
