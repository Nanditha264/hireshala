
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
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6 font-['Inter']">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="flex w-full items-center gap-4 rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all"
          >
            {/* Icon */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1A56DB]">
              <Icon
                size={22}
                strokeWidth={1.8}
                className="text-[#1A56DB]"
              />
            </div>

            {/* Content */}
            <div className="min-w-0 flex-1">
              <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-0.5 truncate">
                {item.title}
              </span>

              <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
                {item.value.toLocaleString()}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TotalCards;