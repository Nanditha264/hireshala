import React from "react";
import { CORPORATE_LAUNCHPAD_PROGRAM } from "./CorporateLaunchpadProgramData"; // Import the corporate program data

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

const CareerSupportPlanCards = ({ plans, isCorporate }) => {
  const programData = isCorporate ? CORPORATE_LAUNCHPAD_PROGRAM : plans; // Use corporate data if isCorporate is true

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {programData.map((plan) => {
        return (
          <div key={plan.id} className="border rounded-lg p-4 shadow-md">
            <div className="flex flex-col items-center">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#172033]">
                {plan.price}
              </span>
              <span className="text-[11px] sm:text-xs font-normal text-[#667085]">
                {plan.billingText}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="text-sm text-[#667085]">{plan.accessDesc}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CareerSupportPlanCards;
