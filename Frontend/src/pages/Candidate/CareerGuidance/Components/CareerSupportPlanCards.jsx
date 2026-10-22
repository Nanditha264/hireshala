import React from "react";

export const CAREER_SUPPORT_PLANS = [
  {
    id: "1-month",
    name: "1 Month Plan",
    price: "₹349",
    billingText: "/month",
    journeyText: "1-month",
    accessTitle: "1 Month Access",
    accessDesc: "Ongoing support for 1 month.",
    supportDuration: "1 Month",
    bannerText: "Get 1 month of Career Support for just ₹349.",
    planId: "6a991a366ac8d7b93845ae2b",
  },
  {
    id: "3-months",
    name: "3 Months Plan",
    price: "₹599",
    billingText: "/plan",
    journeyText: "3-month",
    accessTitle: "3 Months Access",
    accessDesc: "Ongoing support for 3 months.",
    supportDuration: "3 Months",
    bannerText: "Get 3 months of Career Support for just ₹599.",
    planId: "6a991a366ac8d7b93845ae2b",
  },
  {
    id: "6-months",
    name: "6 Months Plan",
    price: "₹749",
    billingText: "/plan",
    journeyText: "6-month",
    accessTitle: "6 Months Access",
    accessDesc: "Ongoing support for 6 months.",
    supportDuration: "6 Months",
    bannerText: "Get 6 months of Career Support for just ₹749.",
    planId: "6a991a366ac8d7b93845ae2b",
  },
  {
    id: "1-year",
    name: "1 Year Plan",
    price: "₹999",
    billingText: "/plan",
    journeyText: "12-month",
    accessTitle: "12 Months Access",
    accessDesc: "Ongoing support for 12 months.",
    supportDuration: "12 Months",
    bannerText: "Get 1 year of Career Support for just ₹999.",
    planId: "6a991a366ac8d7b93845ae2b",
  },
];

const CareerSupportPlanCards = ({ selectedPlan, onSelectPlan }) => {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {CAREER_SUPPORT_PLANS.map((plan) => {
        const isSelected = selectedPlan?.id === plan.id;

        return (
          <div
            key={plan.id}
            onClick={() => onSelectPlan(plan)}
            className={`group relative flex cursor-pointer flex-col justify-between rounded-xl bg-white shadow-xs transition-all duration-200 ${
              isSelected
                ? "border-2 border-[#0055FF] p-[13px] sm:p-[14px]"
                : "border border-[#E2E8F0] p-3.5 sm:p-4 hover:border-[#CBD5E1] hover:shadow-xs"
            }`}
          >
            {/* Header: Icon + Name + Radio Indicator */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {/* 3x3 Grid Icon */}
                <div className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg bg-[#EBF2FE] text-[#0055FF]">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect x="2" y="2" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="8" y="2" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="14" y="2" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="2" y="8" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="8" y="8" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="14" y="8" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="2" y="14" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="8" y="14" width="4" height="4" rx="1" fill="#0055FF" />
                    <rect x="14" y="14" width="4" height="4" rx="1" fill="#0055FF" />
                  </svg>
                </div>
                <span className="text-xs sm:text-[13px] font-semibold text-[#172033]">
                  {plan.name}
                </span>
              </div>

              {/* Radio Indicator */}
              <div
                className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full transition-all ${
                  isSelected
                    ? "border-2 border-[#0055FF] bg-white"
                    : "border border-[#D0D5DD] bg-white group-hover:border-[#94A3B8]"
                }`}
              >
                {isSelected && (
                  <div className="h-2 w-2 rounded-full bg-[#0055FF]" />
                )}
              </div>
            </div>

            {/* Price Line */}
            <div className="mt-2.5 flex items-baseline gap-1">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#172033]">
                {plan.price}
              </span>
              <span className="text-[11px] sm:text-xs font-normal text-[#667085]">
                {plan.billingText}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CareerSupportPlanCards;
