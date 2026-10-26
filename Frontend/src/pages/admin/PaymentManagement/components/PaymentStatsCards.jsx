import React from "react";
import { paymentKpiStats } from "../data/mockPaymentData";

const PaymentStatsCards = ({ stats = paymentKpiStats }) => {
  const cards = [
    {
      id: "total_collected",
      label: "TOTAL COLLECTED",
      value: stats.totalCollected,
      subtext: stats.totalCollectedSubtext,
    },
    {
      id: "successful_payments",
      label: "SUCCESSFUL PAYMENTS",
      value: stats.successfulPayments,
      subtext: stats.successfulPaymentsSubtext,
    },
    {
      id: "todays_collection",
      label: "TODAY'S COLLECTION",
      value: stats.todaysCollection,
      subtext: stats.todaysCollectionSubtext,
    },
    {
      id: "this_month",
      label: "THIS MONTH",
      value: stats.thisMonth,
      subtext: stats.thisMonthSubtext,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/70 shadow-2xs hover:shadow-xs transition-all duration-200"
        >
          <span className="text-[10px] font-normal tracking-wider text-slate-400 uppercase block">
            {card.label}
          </span>
          <span className="text-base sm:text-lg font-medium text-slate-700 mt-1 leading-snug block">
            {card.value}
          </span>
          <span className="text-[11px] text-slate-400 font-normal mt-0.5 block">
            {card.subtext}
          </span>
        </div>
      ))}
    </div>
  );
};

export default PaymentStatsCards;
