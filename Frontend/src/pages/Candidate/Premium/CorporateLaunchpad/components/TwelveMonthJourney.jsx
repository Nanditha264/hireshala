import React from "react";

export default function TwelveMonthJourney() {
  const steps = [
    {
      step: "STEP 01",
      title: "Complete Registration",
      desc: "Submit your details and pay the ₹1,000 registration fee.",
      tag: "Start here",
    },
    {
      step: "STEP 02",
      title: "Team Review & Processing",
      desc: "Our team reviews your profile and contacts you about the next steps.",
      tag: "After registration",
    },
    {
      step: "STEP 03",
      title: "Partner Company Process",
      desc: "Follow the required coordination, documentation and company process.",
      tag: "Within 60 days",
    },
    {
      step: "STEP 04",
      title: "Deployment Outcome",
      desc: "Deployment is completed, or the applicable refund policy is followed if the 60-day commitment is not met.",
      tag: "60-day commitment",
    },
  ];

  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="font-hanken text-[#0052CC] font-bold text-[11px] tracking-wider uppercase block">
          AFTER YOU REGISTER
        </span>
        <h2 className="font-hanken font-semibold text-xl sm:text-2xl lg:text-[26px] text-slate-900 tracking-tight mt-1">
          Your next steps, explained clearly
        </h2>
        <p className="font-hanken mt-1 text-xs sm:text-sm text-slate-500 font-normal">
          Registration starts the process. HireShala’s team guides you through the next steps.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-5 sm:mt-6">
        {steps.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-slate-200/70 bg-white p-5 sm:p-6 shadow-2xs hover:shadow-sm hover:border-blue-200 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <span className="font-hanken text-[#0052CC] font-semibold text-[10px] sm:text-[11px] uppercase tracking-wider block mb-2">
                {item.step}
              </span>
              <h3 className="font-hanken font-semibold text-sm sm:text-base text-slate-900 leading-snug">
                {item.title}
              </h3>
              <p className="font-hanken mt-2 text-xs sm:text-[13px] text-slate-500 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>

            <div className="mt-5">
              <span className="font-hanken inline-block bg-slate-100/90 text-slate-600 text-[10px] sm:text-[11px] font-medium px-2.5 py-1 rounded-md">
                {item.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
