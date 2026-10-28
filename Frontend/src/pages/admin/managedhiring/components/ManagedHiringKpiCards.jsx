import React, { memo } from "react";

const ManagedHiringKpiCards = memo(function ManagedHiringKpiCards({
  totalHr = 4,
  activeHr = 4,
  paidApplicationsToday = 42,
  paidApplicationsMonth = 684,
  paidApplicationsYear = 4812,
  monthCollected = "₹2,04,516",
  yearCollected = "₹14,38,788",
}) {
  const cards = [
    {
      id: "total_hr",
      label: "Total HR Accounts",
      value: totalHr,
      valColor: "text-blue-600",
    },
    {
      id: "active_hr",
      label: "Active HR Accounts",
      value: activeHr,
      valColor: "text-emerald-600",
    },
    {
      id: "paid_today",
      label: "Paid Apps · Today",
      value: paidApplicationsToday,
      valColor: "text-amber-500",
    },
    {
      id: "paid_month",
      label: "Paid Apps · This Month",
      value: paidApplicationsMonth,
      valColor: "text-indigo-600",
    },
    {
      id: "paid_year",
      label: "Paid Apps · This Year",
      value: paidApplicationsYear,
      valColor: "text-purple-600",
    },
  ];

  return (
    <div className="font-['Inter',sans-serif] mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 items-stretch">
        {cards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
          >
            <span
              className="text-xs sm:text-sm font-semibold text-slate-800 truncate"
              title={card.label}
            >
              {card.label}
            </span>
            <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${card.valColor}`}>
              {typeof card.value === "number" ? card.value.toLocaleString() : card.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default ManagedHiringKpiCards;
