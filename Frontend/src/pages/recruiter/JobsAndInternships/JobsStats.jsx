import { useMemo } from "react";
import { Briefcase, GraduationCap, CheckCircle2, XCircle } from "lucide-react";

const JobsStats = ({ listings = [], selectedFilter, onSelectFilter }) => {
  const statsCounts = useMemo(() => {
    const jobs = listings.filter((item) => !item.isInternship).length;
    const internships = listings.filter((item) => item.isInternship).length;
    const active = listings.filter((item) => item.status === "Active").length;
    const closed = listings.filter((item) => item.status === "Closed").length;
    return { jobs, internships, active, closed };
  }, [listings]);

  const cards = [
    {
      key: "Jobs",
      label: "Jobs",
      count: statsCounts.jobs,
      topBorder: "border-t-[#2563EB]",
      activeRing: "ring-2 ring-blue-500/20 border-blue-500",
      icon: Briefcase,
      iconBg: "bg-[#EFF6FF] text-[#2563EB]",
      tag: "Live Jobs",
      tagBg: "bg-[#EFF6FF] text-[#2563EB]",
    },
    {
      key: "Internships",
      label: "Internships",
      count: statsCounts.internships,
      topBorder: "border-t-[#9333EA]",
      activeRing: "ring-2 ring-purple-500/20 border-purple-500",
      icon: GraduationCap,
      iconBg: "bg-[#F3E8FF] text-[#9333EA]",
      tag: "Interns",
      tagBg: "bg-[#F3E8FF] text-[#9333EA]",
    },
    {
      key: "Active",
      label: "Active",
      count: statsCounts.active,
      topBorder: "border-t-[#10B981]",
      activeRing: "ring-2 ring-emerald-500/20 border-emerald-500",
      icon: CheckCircle2,
      iconBg: "bg-[#ECFDF5] text-[#059669]",
      tag: "Active Now",
      tagBg: "bg-[#ECFDF5] text-[#059669]",
    },
    {
      key: "Closed",
      label: "Closed",
      count: statsCounts.closed,
      topBorder: "border-t-[#EF4444]",
      activeRing: "ring-2 ring-rose-500/20 border-rose-500",
      icon: XCircle,
      iconBg: "bg-[#FEF2F2] text-[#DC2626]",
      tag: "Closed",
      tagBg: "bg-[#FEF2F2] text-[#DC2626]",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {cards.map((card) => {
        const isSelected = selectedFilter === card.key;
        const IconComponent = card.icon;
        return (
          <div
            key={card.key}
            onClick={() => onSelectFilter?.(card.key)}
            className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-[3.5px] ${card.topBorder} ${
              isSelected ? card.activeRing : "hover:border-slate-300"
            } p-5 shadow-sm cursor-pointer transition-all hover:shadow-md flex flex-col justify-between`}
          >
            {/* Top Row: Label & Icon */}
            <div className="flex items-center justify-between gap-2">
              <p className="text-slate-500 font-semibold text-xs sm:text-sm tracking-wide">
                {card.label}
              </p>
              <div className={`p-2.5 rounded-xl ${card.iconBg} shrink-0 flex items-center justify-center`}>
                <IconComponent className="w-5 h-5 sm:w-5 sm:h-5" />
              </div>
            </div>

            {/* Bottom Row: Big Count & Badge */}
            <div className="flex items-end justify-between gap-2 mt-4">
              <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none">
                {card.count}
              </p>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${card.tagBg}`}>
                {card.tag}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default JobsStats;
