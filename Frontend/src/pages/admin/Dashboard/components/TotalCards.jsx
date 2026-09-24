import React from "react";
import {
  GraduationCap,
  UserRoundCheck,
  Building2,
  FileText,
  BriefcaseBusiness,
  UsersRound,
} from "lucide-react";

const TotalCards = () => {
  const stats = [
    {
      title: "Total Students",
      value: 18246,
      icon: GraduationCap,
    },
    {
      title: "Total Recruiters",
      value: 21246,
      icon: UserRoundCheck,
    },
    {
      title: "Total Companies",
      value: 15820,
      icon: Building2,
    },
    {
      title: "Active Internships",
      value: 17246,
      icon: FileText,
    },
    {
      title: "Active Jobs",
      value: 12246,
      icon: BriefcaseBusiness,
    },
    {
      title: "Number of Subadmins",
      value: 56,
      icon: UsersRound,
    },
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-8">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex h-[98px] w-full items-center gap-4 rounded-2xl border-2 border-[#C1C3CA40] bg-[#FFFFFF] px-4 shadow-[0_4px_4px_0px_#00000040] transition-all duration-300 hover:-translate-y-1 hover:border-[#8DB4FF] hover:shadow-[0_8px_20px_rgba(26,86,219,0.15)] sm:px-4 md:rounded-[16px]"          >
            {/* Icon */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5D9BE257] md:h-13 md:w-13">
              <Icon
                size={25}
                strokeWidth={1.8}
                className="text-[#1A56DB] sm:h-6 sm:w-6"
              />
            </div>

            {/* Content */}
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-black md:text-[15px]">
                {item.title}
              </p>

              <p className="mt-1 text-base font-medium text-black md:text-[20px]">
                {item.value.toLocaleString()}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TotalCards;