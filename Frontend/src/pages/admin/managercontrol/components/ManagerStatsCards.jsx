import React from "react";

export default function ManagerStatsCards({
  totalManagers = 0,
  activeManagers = 0,
  assignedHrs = 0,
  unassignedHrs = 0,
}) {
  const cards = [
    { label: "Total Managers", value: totalManagers },
    { label: "Active Managers", value: activeManagers },
    { label: "Assigned HRs", value: assignedHrs },
    { label: "Unassigned HRs", value: unassignedHrs },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white rounded-xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs transition-all hover:shadow-xs"
        >
          <p className="text-[11px] sm:text-xs font-semibold text-slate-500 tracking-wide">
            {card.label}
          </p>
          <p className="text-xl sm:text-2xl font-semibold text-slate-900 mt-1 sm:mt-1.5 tracking-tight font-mono">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}

