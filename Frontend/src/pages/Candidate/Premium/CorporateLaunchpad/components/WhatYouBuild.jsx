import React from "react";
import {
  Command,
  AppWindow,
  Zap,
  CircleDot,
  Diamond,
  ArrowUpRight,
} from "lucide-react";

export default function WhatYouBuild() {
  const cards = [
    {
      icon: Command,
      title: "Real Company Projects",
      desc: "Work on practical projects and understand how professional teams approach real-world problems.",
    },
    {
      icon: AppWindow,
      title: "Corporate Exposure",
      desc: "Experience professional workflows, collaboration, communication and workplace expectations.",
    },
    {
      icon: Zap,
      title: "In-Demand Skills",
      desc: "Strengthen practical skills aligned with your chosen domain and career direction.",
      iconColor: "text-amber-500",
      bgColor: "bg-amber-50/80 border-amber-100/70",
    },
    {
      icon: CircleDot,
      title: "Expert Mentorship",
      desc: "Learn with guidance, feedback and practical direction from experienced professionals.",
    },
    {
      icon: Diamond,
      title: "Professional Portfolio",
      desc: "Build project evidence that helps you communicate your skills during future opportunities.",
    },
    {
      icon: ArrowUpRight,
      title: "Career Development",
      desc: "Receive structured support to improve your confidence, profile and transition toward professional roles.",
    },
  ];

  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="text-[#0052CC] font-bold text-xs sm:text-[13px] tracking-wider uppercase block">
          WHAT YOU BUILD
        </span>
        <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl text-[#0F172A] tracking-tight mt-1.5 leading-tight">
          Experience that goes beyond the classroom.
        </h2>
        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-slate-500 max-w-3xl leading-relaxed font-normal">
          The Launchpad focuses on practical exposure so you can demonstrate what you can
          do—not just what you have studied.
        </p>
      </div>

      {/* 6 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-6 sm:mt-8">
        {cards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-7 lg:p-8 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col justify-between h-full group"
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 mb-5 sm:mb-6 transition-transform duration-200 group-hover:scale-105 ${
                    c.bgColor || "bg-blue-50 border border-blue-100/80"
                  } ${c.iconColor || "text-[#0052CC]"}`}
                >
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>

                <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug group-hover:text-[#0052CC] transition-colors">
                  {c.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-[13.5px] text-slate-500 leading-relaxed font-normal">
                  {c.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
