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
      subtext: "All registered HRs",
    },
    {
      id: "active_hr",
      label: "Active HR Accounts",
      value: activeHr,
      subtext: "Able to access portal",
    },
    {
      id: "paid_today",
      label: "Paid Applications · Today",
      value: paidApplicationsToday,
      subtext: "₹299 per application",
    },
    {
      id: "paid_month",
      label: "Paid Applications · This Month",
      value: paidApplicationsMonth,
      subtext: `${monthCollected} collected`,
    },
    {
      id: "paid_year",
      label: "Paid Applications · This Year",
      value: paidApplicationsYear,
      subtext: `${yearCollected} collected`,
    },
  ];

  return (
    <div className="font-['Inter',sans-serif]">
      {/* KPI Cards Grid - Perfectly Arranged & Aligned */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 items-stretch">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between h-full min-h-[122px]"
          >
            {/* Top Area: Label + Number */}
            <div>
              {/* Fixed label container so all numbers align horizontally */}
              <div className="h-6 flex items-start">
                <span className="text-xs font-normal text-slate-500 leading-tight">
                  {card.label}
                </span>
              </div>
              <span className="text-base sm:text-lg font-medium text-slate-700  leading-snug block">
                {card.value}
              </span>
            </div>

            {/* Bottom Subtext: Aligned at bottom */}
            <span
              className="text-xs text-slate-400 font-normal leading-tight truncate"
              title={card.subtext}
            >
              {card.subtext}
            </span>

          </div>
        ))}
      </div>
    </div>
  );
});

export default ManagedHiringKpiCards;
