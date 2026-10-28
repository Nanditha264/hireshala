import React, { useMemo } from "react";
import ticketData from "../data/ticketData";

const SupportStats = () => {
  const stats = useMemo(() => {
    const total = ticketData.length;
    const resolved = ticketData.filter((ticket) => ticket.status === "Resolved").length;
    const pending = ticketData.filter((ticket) => ticket.status === "Pending").length;

    return [
      { title: "Total Tickets", value: total, valColor: "text-blue-600" },
      { title: "Resolved", value: resolved, valColor: "text-emerald-600" },
      { title: "Pending", value: pending, valColor: "text-amber-500" },
    ];
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
        >
          <span
            className="text-xs sm:text-sm font-semibold text-slate-800 truncate"
            title={stat.title}
          >
            {stat.title}
          </span>
          <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${stat.valColor}`}>
            {typeof stat.value === "number" ? stat.value.toLocaleString() : stat.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default SupportStats;