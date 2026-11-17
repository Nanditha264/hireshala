import React from "react";

export default function WhatYouBuild({ programData }) {
  const deploymentCommitment = programData?.deploymentCommitment ?? 60;

  const benefits = [
    {
      num: "01",
      title: "Practical Skill Development",
      desc: "Build skills aligned with your chosen domain and career direction.",
    },
    {
      num: "02",
      title: "Real Project Experience",
      desc: "Apply what you learn through practical, company-oriented projects.",
    },
    {
      num: "03",
      title: "Professional Mentorship",
      desc: "Get guidance and feedback to strengthen your professional approach.",
    },
    {
      num: "04",
      title: "Corporate Exposure",
      desc: "Understand professional communication, collaboration and workplace expectations.",
    },
    {
      num: "05",
      title: "Portfolio Development",
      desc: "Build project evidence that helps demonstrate your practical capabilities.",
    },
    {
      num: "06",
      title: "Partner Company Deployment",
      desc: "Follow the program's defined process for deployment to a Hireshala partner company.",
    },
  ];

  return (
    <div className="w-full">
      {/* 60-day deployment commitment alert banner */}
      <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3.5 sm:p-4 flex items-start gap-3 mb-6 sm:mb-8 shadow-2xs">
        <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
          <svg className="w-3 h-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <div>
          <h4 className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
            {deploymentCommitment}-Day Deployment Commitment
          </h4>
          <p className="mt-0.5 text-xs text-slate-600 leading-relaxed font-normal">
            Hireshala commits to deploying eligible registered candidates to a partner company within {deploymentCommitment} days of the defined registration start date. If deployment does not occur within that period, the published refund policy applies. Review the written eligibility, start-date and refund terms before paying.
          </p>
        </div>
      </div>

      {/* Section Header */}
      <div>
        <span className="text-[#0052CC] font-bold text-[11px] sm:text-xs tracking-wider uppercase block">
          PROGRAM BENEFITS
        </span>
        <h2 className="font-bold text-xl sm:text-2xl lg:text-[26px] text-slate-900 tracking-tight mt-1">
          What you get with Corporate Launchpad
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-400 font-normal">
          A guided path to build practical ability and workplace readiness.
        </p>
      </div>

      {/* 6 Benefits Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-5 sm:mt-6">
        {benefits.map((item) => (
          <div
            key={item.num}
            className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs hover:shadow-xs hover:border-blue-200 transition-all duration-200 flex flex-col justify-start group"
          >
            <span className="inline-block px-2.5 py-0.5 rounded-md bg-blue-50 text-[#0052CC] font-bold text-xs tracking-wide mb-3 w-fit">
              {item.num}
            </span>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 leading-snug group-hover:text-[#0052CC] transition-colors">
              {item.title}
            </h3>
            <p className="mt-2 text-xs sm:text-[13px] text-slate-500 leading-relaxed font-normal">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
