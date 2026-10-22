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
    iconBg: "bg-[#F8E8FF]",
    iconColor: "text-[#8B20C9]",
  },
  {
    id: 2,
    title: "Premium Opportunities",
    value: 96,
    icon: Building2,
    iconBg: "bg-[#FFF5E5]",
    iconColor: "text-[#E39A00]",
  },
  {
    id: 3,
    title: "Direct Posting",
    value: 54,
    icon: BriefcaseBusiness,
    iconBg: "bg-[#EAF2FF]",
    iconColor: "text-[#1749A5]",
  },
];

const RecruiterStats = ({ stats = recruiterStats }) => {
  return (
    <div className="mt-4 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="flex h-[94px] items-center rounded-[16px] border border-[#E7ECF4] bg-white px-5 py-5 shadow-[0_8px_25px_rgba(31,52,89,0.06)] group transition-all duration-300 ease-out hover:-translate-y-[2px] hover:border-[#B8CCF5] hover:bg-[#FCFDFF] hover:shadow-[0_10px_24px_rgba(16,24,40,0.10)] sm:px-7"
          >
            {/* Icon */}
            <div
              className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[18px] ${item.iconBg}`}
            >
              <Icon
                size={25}
                strokeWidth={2.2}
                className={item.iconColor}
              />
            </div>

            {/* Content */}
            <div className="ml-5 min-w-0">
              <p className="truncate font-inter text-[14px] font-medium leading-6 text-[#64748B]">
                {item.title}
              </p>

              <p className="font-inter text-[25px] font-bold leading-[30px] tracking-[-1px] text-[#0F172A]">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RecruiterStats;