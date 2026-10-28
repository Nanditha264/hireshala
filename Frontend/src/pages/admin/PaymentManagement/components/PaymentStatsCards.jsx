import React from "react";
import {
  paymentKpiStats,
  serviceFilters,
} from "../data/mockPaymentData";

const PaymentStatsCards = ({
  stats = paymentKpiStats,
  selectedService = "All",
  onSelectService,
}) => {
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
    <div className="space-y-3.5">
      {/* Service Filter Pills directly above the cards */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-hide">
        {serviceFilters.map((service) => {
          const isActive = selectedService === service;
          return (
            <button
              key={service}
              type="button"
              onClick={() => onSelectService && onSelectService(service)}
              className={`px-3 py-1 rounded-lg text-xs font-normal whitespace-nowrap transition-all duration-150 cursor-pointer ${
                isActive
                  ? "bg-[#005DF6] text-white shadow-2xs font-medium"
                  : "bg-white text-slate-500 border border-slate-200/80 hover:bg-slate-50 hover:text-slate-700 shadow-2xs"
              }`}
            >
              {service}
            </button>
          );
        })}
      </div>

      {/* Top 4 KPI Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 font-['Inter']">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs hover:shadow-xs transition-all duration-200"
          >
            <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-1 truncate">
              {card.label}
            </span>
            <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
              {card.value}
            </span>
            <span className="text-[11px] text-slate-400 font-normal mt-1 block truncate">
              {card.subtext}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentStatsCards;
