import { useMemo } from "react";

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
      activeColor: "border-blue-500 bg-blue-50/20 shadow-xs",
    },
    {
      key: "Internships",
      label: "Internships",
      count: statsCounts.internships,
      activeColor: "border-purple-500 bg-purple-50/20 shadow-xs",
    },
    {
      key: "Active",
      label: "Active",
      count: statsCounts.active,
      activeColor: "border-emerald-500 bg-emerald-50/20 shadow-xs",
    },
    {
      key: "Closed",
      label: "Closed",
      count: statsCounts.closed,
      activeColor: "border-rose-500 bg-rose-50/20 shadow-xs",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 md:gap-5 w-full">
      {cards.map((card) => {
        const isSelected = selectedFilter === card.key;
        return (
          <div
            key={card.key}
            role="button"
            tabIndex={0}
            onClick={() => onSelectFilter?.(card.key)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectFilter?.(card.key);
              }
            }}
            className={`bg-white rounded-xl border p-3.5 sm:p-4 shadow-2xs flex flex-col justify-between h-[90px] relative overflow-hidden group cursor-pointer transition-all ${
              isSelected
                ? card.activeColor
                : "border-slate-200/90 hover:border-slate-300 hover:shadow-xs"
            }`}
          >
            {/* Top Row: Label */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500 text-xs font-semibold tracking-wide truncate">
                {card.label}
              </span>
            </div>

            {/* Bottom Row: Value */}
            <div className="flex items-end justify-between gap-2">
              <span className="text-2xl font-medium text-slate-900 tracking-tight leading-none">
                {card.count}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default JobsStats;

