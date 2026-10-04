import React from "react";

export default function TwelveMonthJourney() {
  const steps = [
    {
      num: "01",
      title: "Choose Your Domain",
      desc: "Select a direction aligned with your interests and career goals.",
    },
    {
      num: "02",
      title: "Build Practical Skills",
      desc: "Develop job-relevant skills through structured learning and guidance.",
    },
    {
      num: "03",
      title: "Work on Projects",
      desc: "Apply your learning through practical company-oriented projects.",
    },
    {
      num: "04",
      title: "Grow Your Career",
      desc: "Build experience, portfolio and professional readiness for your next opportunity.",
    },
  ];

  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="font-hanken text-[#0052CC] font-bold text-xs sm:text-[13px] tracking-wider uppercase block">
          12-MONTH JOURNEY
        </span>
        <h2 className="font-hanken text-xl font-bold leading-snug text-[#0F172A] sm:text-3xl mt-1.5">
          A clear path from learning to experience.
        </h2>
        <p className="font-hanken text-xs leading-relaxed text-[#64748B] sm:text-base max-w-2xl mt-2">
          A structured four-stage process designed to build confidence, practical skills, and portfolio readiness.
        </p>
      </div>

      {/* 4-Step Card Container */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-2xs mt-6 sm:mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x divide-slate-100">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className={`flex flex-col justify-start ${idx > 0 ? "lg:pl-8 xl:pl-9" : ""
                } ${idx < steps.length - 1 ? "lg:pr-8 xl:pr-9" : ""}`}
            >
              <span className="font-hanken text-[#0052CC] font-black text-sm sm:text-base tracking-wider block mb-2.5">
                {step.num}
              </span>
              <h3 className="font-hanken font-bold text-base sm:text-lg text-slate-900 leading-snug">
                {step.title}
              </h3>
              <p className="font-hanken mt-2 text-xs sm:text-[13.5px] text-slate-500 leading-relaxed font-normal">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
