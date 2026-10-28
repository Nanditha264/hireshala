import React from "react";

const STATS_DATA = [
  {
    id: 1,
    title: "Homepage Banners",
    value: 12,
    valColor: "text-blue-600",
  },
  {
    id: 2,
    title: "Notifications",
    value: 6,
    valColor: "text-amber-500",
  },
  {
    id: 3,
    title: "Announcements",
    value: 3,
    valColor: "text-emerald-600",
  },
  {
    id: 4,
    title: "Pricing Models",
    value: 4,
    valColor: "text-indigo-600",
  },
];

const ContentStatsCards = () => {
  return (
    <div className="space-y-4 font-['Inter',sans-serif]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6">
        {STATS_DATA.map((stat) => (
          <div
            key={stat.id}
            className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
          >
            <span className="text-xs font-medium text-slate-600 truncate" title={stat.title}>
              {stat.title}
            </span>
            <span className={`ttext-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-2 ${stat.valColor}`}>
              {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentStatsCards;
