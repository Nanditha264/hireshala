import React from "react";

export default function SelectionTrackerKpiCards({ stats }) {
  const cards = [
    {
      title: "Total Students Selected",
      value: stats.totalUnique,
      subtitle: stats.totalSubtitle || "Unique students in this category",
    },
    {
      title: "Selected Today",
      value: stats.todayUnique,
      subtitle: stats.todaySubtitle || "Unique students selected today",
    },
    {
      title: "Selected This Month",
      value: stats.monthUnique,
      subtitle: stats.monthSubtitle || "Unique students selected this month",
    },
    {
      title: "Selected This Year",
      value: stats.yearUnique,
      subtitle: stats.yearSubtitle || "Unique students selected this year",
    },
    {
      title: "Average Offered",
      value: stats.avgOfferedDisplay,
      subtitle: stats.avgOfferedSubtitle || "Average annual CTC",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 pb-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
        >
          <div>
            <span
              className="text-xs font-semibold text-slate-500 block"
              title={card.title}
            >
              {card.title}
            </span>
          </div>

          <div className="mt-3">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight transition-all duration-200">
              {card.value}
            </div>
            <div
              className="text-[11px] font-medium text-slate-400 mt-1 line-clamp-1"
              title={card.subtitle}
            >
              {card.subtitle}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
