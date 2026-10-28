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
      valColor: "text-blue-600",
    },
    {
      id: "visible",
      label: "Visible on Website",
      value: visibleCompanies,
      valColor: "text-emerald-600",
    },
    {
      id: "hidden",
      label: "Hidden Companies",
      value: hiddenCompanies,
      valColor: "text-amber-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
      {cards.map((card) => (
        <div
          key={card.id}
          className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
        >
          <span className="text-xs font-medium text-slate-600 text-slate-800 truncate" title={card.label}>
            {card.label}
          </span>
          <span className={`ttext-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-2 ${card.valColor}`}>
            {typeof card.value === "number" ? card.value.toLocaleString() : card.value}
          </span>
        </div>
      ))}
    </div>
  );
}
