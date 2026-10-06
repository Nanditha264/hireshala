import React from "react";

const ShortlistedStats = ({
  candidates = [],
  loading = false,
  activeType = "All",
  onTypeSelect,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 md:gap-5 w-full">
        {[1, 2, 3].map((item) => (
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

  const totalShortlisted = candidates.length;
  const jobsCount = candidates.filter(
    (c) => (c.type || "").toLowerCase() === "job"
  ).length;
  const internshipsCount = candidates.filter(
    (c) => (c.type || "").toLowerCase() === "internship"
  ).length;

  const cards = [
    {
      id: "All",
      label: "Total Shortlisted",
      value: totalShortlisted,
    },
    {
      id: "Jobs",
      label: "Jobs",
      value: jobsCount,
    },
    {
      id: "Internships",
      label: "Internships",
      value: internshipsCount,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 md:gap-5 w-full">
      {cards.map((card, idx) => {
        const isActive = activeType === card.id;

        return (
          <div
            key={card.id || idx}
            role="button"
            tabIndex={0}
            onClick={() => onTypeSelect?.(isActive ? "All" : card.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onTypeSelect?.(isActive ? "All" : card.id);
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

export default ShortlistedStats;
