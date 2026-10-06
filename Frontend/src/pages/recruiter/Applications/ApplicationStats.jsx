import React from "react";

const ApplicationStats = ({
  stats,
  loading = false,
  activeStatus = "All",
  onStatusSelect,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 md:gap-5 w-full">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white rounded-xl border border-slate-200/90 p-3.5 sm:p-4 h-[90px] flex flex-col justify-between animate-pulse"
          >
            <div className="h-3 w-20 bg-slate-100 rounded" />
            <div className="h-7 w-12 bg-slate-100 rounded" />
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
    },
    {
      id: "Applied",
      label: "Applied",
      value: appliedCount,
    },
    {
      id: "Shortlisted",
      label: "Shortlisted",
      value: shortlistedCount,
    },
    {
      id: "Selected",
      label: "Selected",
      value: selectedCount,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 md:gap-5 w-full">
      {cards.map((card, idx) => {
        const isActive = activeStatus === card.id;

        return (
          <div
            key={card.id || idx}
            role="button"
            tabIndex={0}
            onClick={() => onStatusSelect?.(isActive ? "All" : card.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onStatusSelect?.(isActive ? "All" : card.id);
              }
            }}
            className={`bg-white rounded-xl border p-3.5 sm:p-4 shadow-2xs flex flex-col justify-between h-[90px] relative overflow-hidden group cursor-pointer transition-all ${
              isActive
                ? "border-blue-500 bg-blue-50/20 shadow-xs"
                : "border-slate-200/90 hover:border-blue-200 hover:shadow-xs"
            }`}
          >
            {/* Top Row: Label */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500 text-xs font-medium tracking-wide truncate">
                {card.label}
              </span>
            </div>

            {/* Bottom Row: Value */}
            <div className="flex items-end justify-between gap-2">
              <span className="text-2xl font-medium text-slate-900 tracking-tight leading-none">
                {card.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ApplicationStats;
