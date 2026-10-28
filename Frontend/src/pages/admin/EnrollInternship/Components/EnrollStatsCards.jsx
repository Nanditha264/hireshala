import React from "react";
import { Users, Calendar } from "lucide-react";

export default function EnrollStatsCards({ stats = [] }) {
  const getIcon = (type, iconColor) => {
    if (type === "user") {
      return <Users size={20} className={iconColor} strokeWidth={2} />;
    }
    return <Calendar size={20} className={iconColor} strokeWidth={2} />;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 font-['Inter',sans-serif]">
      {stats.map((stat) => (
        <div
          key={stat.id || stat.label}
          className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all flex items-center gap-3.5 min-h-[96px]"
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg}`}
          >
            {getIcon(stat.type, stat.iconColor)}
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-0.5">
              {stat.label}
            </span>
            <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
              {stat.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
