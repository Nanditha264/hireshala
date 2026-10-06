import React from "react";
import { FileText, Send, UserCheck, CheckCircle2 } from "lucide-react";

const ApplicationStats = ({
  stats,
  loading = false,
  activeStatus = "All",
  onStatusSelect,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 animate-pulse"
          >
            <div className="h-4 w-24 bg-slate-100 rounded mb-3" />
            <div className="h-8 w-12 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const totalApplications = stats?.totalApplications ?? stats?.totalApplicant ?? stats?.total ?? 5;
  const appliedCount = stats?.applied ?? stats?.newApplicant ?? stats?.new ?? 2;
  const shortlistedCount = stats?.shortlisted ?? 1;
  const selectedCount = stats?.selected ?? stats?.hired ?? 1;

  const cards = [
    {
      id: "All",
      label: "Total Applications",
      value: totalApplications,
      topBorder: "border-t-[#003996]",
      icon: FileText,
      iconBg: "bg-blue-50 text-[#003996]",
      tag: "All Pool",
      tagBg: "bg-blue-50 text-[#003996]",
    },
    {
      id: "Applied",
      label: "Applied",
      value: appliedCount,
      topBorder: "border-t-[#9333EA]",
      icon: Send,
      iconBg: "bg-purple-50 text-[#9333EA]",
      tag: "New",
      tagBg: "bg-purple-50 text-[#9333EA]",
    },
    {
      id: "Shortlisted",
      label: "Shortlisted",
      value: shortlistedCount,
      topBorder: "border-t-[#F59E0B]",
      icon: UserCheck,
      iconBg: "bg-amber-50 text-[#D97706]",
      tag: "In Review",
      tagBg: "bg-amber-50 text-[#D97706]",
    },
    {
      id: "Selected",
      label: "Selected",
      value: selectedCount,
      topBorder: "border-t-[#10B981]",
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-[#059669]",
      tag: "Accepted",
      tagBg: "bg-emerald-50 text-[#059669]",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        const isActive = activeStatus === card.id;

        return (
          <div
            key={card.id || idx}
            role="button"
            tabIndex={0}
            onClick={() => onStatusSelect?.(card.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onStatusSelect?.(card.id);
              }
            }}
            className={`relative bg-white rounded-2xl border border-slate-200/90 border-t-[3.5px] ${card.topBorder
              } p-4 sm:p-5 shadow-2xs transition-all cursor-pointer flex flex-col justify-between ${isActive
                ? " shadow-md -translate-y-0.5 bg-blue-50/15"
                : "hover:shadow-md hover:-translate-y-0.5 hover:border-slate-300"
              }`}
          >
            {/* Top Row: Label & Icon */}
            <div className="flex items-center justify-between gap-2">
              <p className="text-slate-500 font-semibold text-xs sm:text-sm tracking-wide">
                {card.label}
              </p>
              <div
                className={`p-2 sm:p-2.5 rounded-xl ${card.iconBg} shrink-0 flex items-center justify-center`}
              >
                <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
            </div>

            {/* Bottom Row: Big Count & Tag Badge */}
            <div className="flex items-end justify-between gap-2 mt-3.5 sm:mt-4">
              <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none">
                {card.value}
              </p>
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold ${card.tagBg}`}
              >
                {card.tag}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ApplicationStats;
