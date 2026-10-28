import React from "react";
import {
  Building2,
  CheckCircle,
  Hourglass,
  Briefcase,
  Users,
  UserCheck,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

export default function StatsCards({ stats }) {
  const getIcon = (type) => {
    switch (type) {
      case "building":
        return <Building2 className="w-5 h-5 text-[#2563EB]" />;
      case "verified":
        return <CheckCircle className="w-5 h-5 text-[#10B981]" />;
      case "pending":
        return <Hourglass className="w-5 h-5 text-[#F97316]" />;
      case "briefcase":
        return <Briefcase className="w-5 h-5 text-[#9333EA]" />;
      case "recruiters":
        return <Users className="w-5 h-5 text-[#0D9488]" />;
      case "active_jobs":
        return <UserCheck className="w-5 h-5 text-[#0284C7]" />;
      default:
        return <Building2 className="w-5 h-5 text-[#2563EB]" />;
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 mb-6 font-['Inter']">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-1 truncate">
                {stat.title}
              </span>
              <div className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
                {stat.value}
              </div>
            </div>

            <div
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.badgeBg}`}
            >
              {getIcon(stat.type)}
            </div>
          </div>

          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-400 font-normal">
            {stat.isIncrease ? (
              <span className="inline-flex items-center text-emerald-600 font-medium gap-0.5">
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </span>
            ) : (
              <span className="inline-flex items-center text-rose-500 font-medium gap-0.5">
                <TrendingDown className="w-3 h-3" />
                {stat.change}
              </span>
            )}
            <span className="text-slate-400 font-normal text-[11px] truncate">
              {stat.period}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
