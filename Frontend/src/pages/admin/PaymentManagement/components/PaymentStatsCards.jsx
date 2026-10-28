import React from "react";
import {
  paymentKpiStats,
  serviceFilters,
} from "../data/mockPaymentData";

const cardStyles = {
  total_collected: {
    valColor: "text-blue-600",
  },
  successful_payments: {
    valColor: "text-emerald-600",
  },
  todays_collection: {
    valColor: "text-amber-500",
  },
  this_month: {
    valColor: "text-indigo-600",
  },
};

const PaymentStatsCards = ({
  stats = paymentKpiStats,
  selectedService = "All",
  onSelectService,
}) => {
  const cards = [
    {
      id: "total_collected",
      label: "Total Collected",
      value: stats.totalCollected,
    },
    {
      id: "successful_payments",
      label: "Successful Payments",
      value: stats.successfulPayments,
    },
    {
      id: "todays_collection",
      label: "Today's Collection",
      value: stats.todaysCollection,
    },
    {
      id: "this_month",
      label: "This Month",
      value: stats.thisMonth,
    },
  ];

  return (
    <div className="space-y-4 font-['Inter',sans-serif]">
      {/* Service Filter Pills directly above the cards */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-hide">
        {serviceFilters.map((service) => {
          const isActive = selectedService === service;
          return (
            <button
              key={service}
              type="button"
              onClick={() => onSelectService && onSelectService(service)}
              className={`px-3 py-1 rounded-lg text-xs font-normal whitespace-nowrap transition-all duration-150 cursor-pointer ${isActive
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6">
        {cards.map((card) => {
          const style = cardStyles[card.id] || {
            valColor: "text-blue-600",
          };

          return (
            <div
              key={card.id}
              className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
            >
              <span className="text-xs font-medium text-slate-600 truncate" title={card.label}>
                {card.label}
              </span>
              <span className={`text-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-1 ${style.valColor}`}>
                {card.value}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PaymentStatsCards;
