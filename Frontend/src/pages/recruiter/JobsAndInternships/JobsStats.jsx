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
    { key: "Jobs", label: "Jobs", count: statsCounts.jobs, border: "border-blue-500 ring-2 ring-blue-500/20" },
    { key: "Internships", label: "Internships", count: statsCounts.internships, border: "border-purple-500 ring-2 ring-purple-500/20" },
    { key: "Active", label: "Active", count: statsCounts.active, border: "border-emerald-500 ring-2 ring-emerald-500/20" },
    { key: "Closed", label: "Closed", count: statsCounts.closed, border: "border-rose-500 ring-2 ring-rose-500/20" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {cards.map((card) => {
        const isSelected = selectedFilter === card.key;
        return (
          <div
            key={card.key}
            onClick={() => onSelectFilter(card.key)}
            className={`bg-white rounded-2xl border ${
              isSelected ? card.border : "border-slate-200/80 hover:border-slate-300"
            } p-5 shadow-sm cursor-pointer transition-all`}
          >
            <p className="text-slate-500 font-medium text-xs sm:text-sm">
              {card.label}
            </p>
            <p className="text-slate-900 font-bold text-2xl sm:text-3xl mt-2">
              {card.count}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default JobsStats;
