

export const buildDynamicPlans = (careerSupport) => {
  const p = careerSupport?.plans || {};
  return [
    {
      id: "1-month",
      name: p.oneMonth?.label || "1 Month Plan",
      price:
        p.oneMonth?.price != null
          ? `₹${Number(p.oneMonth.price).toLocaleString("en-IN")}`
          : "₹199",
      billingText: "/month",
      journeyText: "1-month",
      accessTitle: "1 Month Access",
      accessDesc: p.oneMonth?.description || "Ongoing support for 1 month.",
      supportDuration: "1 Month",
      bannerText: `Get 1 month of Career Support for just ${
        p.oneMonth?.price != null ? `₹${p.oneMonth.price}` : "₹199"
      }.`,
      features: p.oneMonth?.features || [
        "Resume & Profile Support",
        "1 on 1 Career Guidance",
        "Direct WhatsApp & Call Support",
        "Opportunity Updates",
      ],
      description: p.oneMonth?.description || "Ongoing support for 1 month.",
      planId: "oneMonth",
    },
    {
      id: "3-months",
      name: p.threeMonths?.label || "3 Months Plan",
      price:
        p.threeMonths?.price != null
          ? `₹${Number(p.threeMonths.price).toLocaleString("en-IN")}`
          : "₹499",
      billingText: "/plan",
      journeyText: "3-month",
      accessTitle: "3 Months Access",
      accessDesc: p.threeMonths?.description || "Ongoing support for 3 months.",
      supportDuration: "3 Months",
      bannerText: `Get 3 months of Career Support for just ${
        p.threeMonths?.price != null ? `₹${p.threeMonths.price}` : "₹499"
      }.`,
      features: p.threeMonths?.features || [
        "Full Resume & ATS Optimization",
        "1 on 1 Career Guidance",
        "Curated Opportunity Updates",
        "Interview Preparation",
        "Direct WhatsApp & Call Support",
      ],
      description: p.threeMonths?.description || "Ongoing support for 3 months.",
      planId: "threeMonths",
    },
    {
      id: "6-months",
      name: p.sixMonths?.label || "6 Months Plan",
      price:
        p.sixMonths?.price != null
          ? `₹${Number(p.sixMonths.price).toLocaleString("en-IN")}`
          : "₹599",
      billingText: "/plan",
      journeyText: "6-month",
      accessTitle: "6 Months Access",
      accessDesc: p.sixMonths?.description || "Ongoing support for 6 months.",
      supportDuration: "6 Months",
      bannerText: `Get 6 months of Career Support for just ${
        p.sixMonths?.price != null ? `₹${p.sixMonths.price}` : "₹599"
      }.`,
      features: p.sixMonths?.features || [
        "Full ATS Resume Rebuild",
        "Regular 1 on 1 Mentorship",
        "Priority Opportunity Updates",
        "Mock Interviews & Feedback",
        "Direct WhatsApp & Call Support",
      ],
      description: p.sixMonths?.description || "Ongoing support for 6 months.",
      planId: "sixMonths",
    },
    {
      id: "1-year",
      name: p.oneYear?.label || "1 Year Plan",
      price:
        p.oneYear?.price != null
          ? `₹${Number(p.oneYear.price).toLocaleString("en-IN")}`
          : "₹999",
      billingText: "/plan",
      journeyText: "12-month",
      accessTitle: "12 Months Access",
      accessDesc: p.oneYear?.description || "Ongoing support for 12 months.",
      supportDuration: "12 Months",
      bannerText: `Get 1 year of Career Support for just ${
        p.oneYear?.price != null ? `₹${p.oneYear.price}` : "₹999"
      }.`,
      features: p.oneYear?.features || [
        "Complete Career Transformation",
        "Unlimited 1 on 1 Guidance Sessions",
        "Priority Placement Assistance",
        "Mock Interviews & Feedback",
        "Dedicated Career Mentor",
      ],
      description: p.oneYear?.description || "Ongoing support for 12 months.",
      planId: "oneYear",
    },
  ];
};

export const CAREER_SUPPORT_PLANS = buildDynamicPlans();

const CareerSupportPlanCards = ({ plans, selectedPlan, onSelectPlan }) => {
  const activePlans = plans && plans.length > 0 ? plans : CAREER_SUPPORT_PLANS;

  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
      {activePlans.map((plan) => {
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
