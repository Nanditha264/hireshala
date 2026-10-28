import React from "react";

const getToneColor = (id, type) => {
  switch (id || type) {
    case "total":
    case "building":
      return "text-blue-600";
    case "verified":
      return "text-emerald-600";
    case "pending":
      return "text-amber-500";
    case "hiring":
    case "briefcase":
      return "text-purple-600";
    case "recruiters":
      return "text-teal-600";
    case "jobs":
    case "active_jobs":
      return "text-indigo-600";
    default:
      return "text-blue-600";
  }
};

const formatTitle = (rawTitle) => {
  if (!rawTitle) return "";
  return rawTitle
    .replace(/\n/g, " ")
    .toLowerCase()
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
};

export default function StatsCards({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 sm:gap-4 mb-6 font-['Inter',sans-serif]">
      {stats.map((stat) => {
        const valColor = getToneColor(stat.id, stat.type);
        const title = formatTitle(stat.title);
        return (
          <div
            key={stat.id}
            className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
          >
            <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate" title={title}>
              {title}
            </span>
            <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${valColor}`}>
              {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}
