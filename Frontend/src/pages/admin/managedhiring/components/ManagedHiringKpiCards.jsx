import React, { memo } from "react";

const ManagedHiringKpiCards = memo(function ManagedHiringKpiCards({
  totalHr = 6,
  activeHr = 5,
  paidApplications = 14,
  paymentAmount = "₹4,186",
  amountSubtext = "₹299 per paid application",
  paidAppsSubtext = "This month · ₹4,186 collected",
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
      subtext: "Enabled accounts",
    },
    {
      id: "paid_apps",
      label: "Paid Applications",
      value: paidApplications,
      subtext: paidAppsSubtext,
    },
    {
      id: "payment_amount",
      label: "Payment Amount",
      value: paymentAmount,
      subtext: amountSubtext,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all duration-200"
        >
          <span className="text-[11px] font-normal tracking-wide text-slate-500 uppercase block">
            {card.label}
          </span>
          <span className="text-2xl sm:text-2xl font-semibold text-slate-800 mt-2 leading-none block tracking-tight">
            {card.value}
          </span>
          <span className="text-xs text-slate-400 font-normal mt-2 block">
            {card.subtext}
          </span>
        </div>
      ))}
    </div>
  );
});

export default ManagedHiringKpiCards;
