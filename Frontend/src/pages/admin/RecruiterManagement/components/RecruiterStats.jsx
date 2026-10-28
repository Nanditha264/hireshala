import React from "react";
import {
  Users,
  Building2,
  BriefcaseBusiness,
} from "lucide-react";

const recruiterStats = [
  {
    id: 1,
    title: "Total Recruiters",
    value: 248,
    icon: Users,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    id: 2,
    title: "Premium Opportunities",
    value: 96,
    icon: Building2,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    id: 3,
    title: "Direct Posting",
    value: 54,
    icon: BriefcaseBusiness,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
];

const RecruiterStats = ({ stats = recruiterStats }) => {
  return (
    <div className="mt-4 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 font-['Inter',sans-serif]">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all flex items-center gap-3.5 min-h-[96px]"
          >
            {/* Icon */}
            <div
              className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-xl ${item.iconBg}`}
            >
              <Icon
                size={20}
                strokeWidth={2}
                className={item.iconColor}
              />
            </div>

            {/* Content */}
            <div className="min-w-0">
              <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-0.5">
                {item.title}
              </span>
              <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
                {item.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecruiterStats;