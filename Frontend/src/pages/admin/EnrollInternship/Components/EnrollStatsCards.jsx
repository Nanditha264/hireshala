import React from "react";
import { Users, Calendar } from "lucide-react";

export default function EnrollStatsCards({ stats = [] }) {
  const getIcon = (type, iconColor) => {
    if (type === "user") {
      return <Users size={22} className={iconColor} strokeWidth={2} />;
    }
    return <Calendar size={22} className={iconColor} strokeWidth={2} />;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
      {stats.map((stat) => (
        <div
          key={stat.id || stat.label}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xs hover:shadow-xs transition-all flex items-center gap-4 min-h-[100px]"
        >
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg}`}
          >
            {getIcon(stat.type, stat.iconColor)}
          </div>

          <div className="flex flex-col min-w-0">
            <span className="text-xs sm:text-sm font-medium text-[#475569] leading-tight">
              {stat.label}
            </span>
            <span className="text-2xl sm:text-[28px] font-bold text-[#0F172A] tracking-tight mt-1 leading-none">
              {stat.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
