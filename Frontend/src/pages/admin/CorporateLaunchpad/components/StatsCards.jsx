import React from "react";
import { UserPlus, Clock, CheckCircle2, UserCheck, Briefcase, FileText } from "lucide-react";

export default function StatsCards({ stats }) {
  const getIcon = (type) => {
    switch (type) {
      case "total":
      case "candidate":
        return <UserPlus className="w-5 h-5 text-[#002068]" />;
      case "companies":
        return <Briefcase className="w-5 h-5 text-[#0284C7]" />;
      case "pending":
        return <Clock className="w-5 h-5 text-[#EA580C]" />;
      case "resolved":
        return <CheckCircle2 className="w-5 h-5 text-[#2563EB]" />;
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />;
      case "enrolled":
        return <UserCheck className="w-5 h-5 text-[#16A34A]" />;
      case "ongoing":
      case "running":
        return <FileText className="w-5 h-5 text-[#2563EB]" />;
      default:
        return <UserPlus className="w-5 h-5 text-[#002068]" />;
    }
  };

  const gridColsClass =
    stats.length === 5
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-4"
      : "grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5";

  return (
    <div className={`grid ${gridColsClass}`}>
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white h-[92px] sm:h-auto rounded-[8px] sm:rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-row items-center gap-3 sm:gap-4 transition-all duration-300 sm:hover:border-[#2166E8] sm:hover:shadow-[0_8px_24px_rgba(33,102,232,0.15)] sm:hover:-translate-y-1 cursor-pointer"
        >
          {/* Icon Badge */}
          <div className={`w-[48px] h-[48px] sm:w-12 sm:h-12 rounded-[8px] sm:rounded-xl flex items-center justify-center shrink-0 p-3 ${stat.iconBg}`}>
            {getIcon(stat.iconType)}
          </div>

          {/* Text Content */}
          <div className="min-w-0 flex-1">
            <p className="font-['Inter'] font-bold sm:font-semibold text-[10px] sm:text-[12px] leading-[15px] sm:leading-[16px] tracking-[0.5px] sm:tracking-[1.1px] align-middle uppercase text-[#94A3B8] sm:text-[#585F6C] mb-0.5 whitespace-pre-line truncate">
              {stat.title}
            </p>
            <h3 className={`font-['Hanken_Grotesk'] font-bold text-[24px] sm:text-[28px] leading-[32px] sm:leading-[38px] tracking-[-0.6px] align-middle ${stat.textColor}`}>
              {stat.value}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}
