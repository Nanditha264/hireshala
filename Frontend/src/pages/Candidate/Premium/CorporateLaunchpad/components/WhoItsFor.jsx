import React from "react";

export default function WhoItsFor() {
  const audiences = [
    {
      title: "College Students & Recent Graduates",
      desc: "Bridge the gap between academic learning and practical workplace experience.",
    },
    {
      title: "Freshers Without Experience",
      desc: "Build practical evidence of your abilities and become more prepared for professional opportunities.",
    },
    {
      title: "Career Starters",
      desc: "Get structured direction, mentorship and a practical environment to start your professional journey.",
    },
    {
      title: "Career Explorers",
      desc: "Explore a domain through projects and professional exposure before moving into a long-term role.",
    },
  ];

  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="font-hanken text-[#0052CC] font-bold text-xs sm:text-[13px] tracking-wider uppercase block">
          WHO IT'S FOR
        </span>
        <h2 className="font-hanken text-xl font-bold leading-snug text-[#0F172A] sm:text-3xl mt-1.5">
          Built for candidates ready to gain experience.
        </h2>
        <p className="font-hanken text-xs leading-relaxed text-[#64748B] sm:text-base max-w-2xl mt-2">
          Designed for students, fresh graduates, and career starters stepping into their professional journey.
        </p>
      </div>

      {/* 4 Cards Grid (2x2) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
        {audiences.map((item, idx) => (
          <div
            key={idx}
            className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 lg:p-8 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col justify-start h-full group"
          >
            <h3 className="font-hanken font-bold text-base sm:text-lg text-slate-900 leading-snug group-hover:text-[#0052CC] transition-colors">
              {item.title}
            </h3>
            <p className="font-hanken mt-2.5 text-xs sm:text-[13.5px] text-slate-500 leading-relaxed font-normal">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
