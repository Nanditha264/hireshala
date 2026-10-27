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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between"
        >
          {/* Label */}
          <div>
            <span className="text-xs font-semibold text-[#64748B]">
              {card.label}
            </span>
          </div>

          {/* Big Value */}
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
              {card.value}
            </span>
          </div>

          {/* Subtext */}
          <p className="text-xs text-[#94A3B8] font-normal mt-1">
            {card.subtext}
          </p>
        </div>
      ))}
    </div>
  );
}
