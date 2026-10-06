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
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-3.5 mb-6 font-['Inter']">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white rounded-xl p-3 sm:p-4 border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.04)] flex flex-col justify-between transition-all duration-300 sm:hover:border-[#2166E8] sm:hover:shadow-[0_8px_24px_rgba(33,102,232,0.15)] sm:hover:-translate-y-1 cursor-pointer"
        >
          <div className="flex items-start gap-2 sm:gap-3">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 ${stat.badgeBg}`}
            >
              {getIcon(stat.type)}
            </div>

            <div className="flex-1 min-w-0">
              <span className="text-[9px] sm:text-[10px] font-bold text-[#94A3B8] tracking-[0.5px] leading-[13px] sm:leading-[15px] block uppercase whitespace-pre-line align-middle">
                {stat.title}
              </span>
              <div className={`text-[18px] sm:text-[20px] font-bold leading-[24px] sm:leading-[28px] tracking-normal align-middle mt-0.5 ${stat.iconColor || "text-gray-900"}`}>
                {stat.value}
              </div>
            </div>
          </div>

          <div className="mt-2.5 sm:mt-3 pt-1.5 sm:pt-2 border-t border-gray-50 flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold flex-wrap">
            {stat.isIncrease ? (
              <span className="inline-flex items-center text-emerald-600 gap-0.5">
                <TrendingUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                ↑ {stat.change}
              </span>
            ) : (
              <span className="inline-flex items-center text-rose-500 gap-0.5">
                <TrendingDown className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                ↓ {stat.change}
              </span>
            )}
            <span className="text-gray-400 font-normal text-[10px] sm:text-[11px]">
              {stat.period}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
