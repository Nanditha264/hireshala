import React from "react";

const getToneColor = (id, index) => {
  switch (id) {
    case "total":
      return "text-blue-600";
    case "today":
      return "text-emerald-600";
    case "month":
      return "text-purple-600";
    case "year":
      return "text-amber-500";
    default: {
      const colors = ["text-blue-600", "text-emerald-600", "text-purple-600", "text-amber-500"];
      return colors[index % colors.length];
    }
  }
};

export default function EnrollStatsCards({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
      {stats.map((stat, idx) => {
        const valColor = getToneColor(stat.id, idx);
        return (
          <div
            key={stat.id || stat.label}
            className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
          >
            <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate" title={stat.label}>
              {stat.label}
            </span>
            <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${valColor}`}>
              {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}
