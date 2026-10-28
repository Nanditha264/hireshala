import React from "react";

export default function CompanyLogoStatsCards({
  totalCompanies = 0,
  visibleCompanies = 0,
  hiddenCompanies = 0,
}) {
  const cards = [
    {
      id: "total",
      label: "Total Companies",
      value: totalCompanies,
      subtext: "All company records",
    },
    {
      id: "visible",
      label: "Visible on Website",
      value: visibleCompanies,
      subtext: "Currently enabled",
    },
    {
      id: "hidden",
      label: "Hidden Companies",
      value: hiddenCompanies,
      subtext: "Not shown publicly",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 mb-6 font-['Inter',sans-serif]">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between min-h-[96px]"
        >
          {/* Label */}
          <div>
            <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-1">
              {card.label}
            </span>
          </div>

          {/* Value */}
          <div>
            <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
              {card.value}
            </span>
          </div>

          {/* Subtext */}
          <p className="text-[11px] text-slate-400 font-normal mt-0.5">
            {card.subtext}
          </p>
        </div>
      ))}
    </div>
  );
}
