import React from "react";
import { Layers, UserCheck, Building2, TrendingUp } from "lucide-react";

export default function ProgramOverview() {
  const features = [
    {
      icon: Layers,
      title: "Live Projects",
      desc: "Work on practical projects and strengthen your portfolio.",
    },
    {
      icon: UserCheck,
      title: "Personalized Guidance",
      desc: "Get guidance based on your skills, interests and goals.",
    },
    {
      icon: Building2,
      title: "Partner Companies",
      desc: "Get connected with suitable internship opportunities.",
    },
    {
      icon: TrendingUp,
      title: "Career Support",
      desc: "Receive support during the selection and joining process.",
    },
  ];

  return (
    <div className="w-full space-y-6 sm:space-y-8">
      {/* 1. Internship Program Overview Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs">
        <h2 className="font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">
          Internship Program
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-400 font-normal">
          Turn your knowledge into practical experience.
        </p>

        <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl font-normal">
          The Hireshala Internship Program is designed for college students, fresh graduates
          and career starters who want to gain practical industry experience. After successful
          enrollment, Hireshala works with partner companies to support your internship selection journey.
        </p>
      </div>

      {/* 2. What You Get Card */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-2xs">
        <h2 className="font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">
          What You Get
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-400 font-normal">
          Everything you need to gain practical exposure.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs hover:shadow-xs hover:border-blue-200 transition-all flex flex-col justify-between h-full"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-[#0052CC] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>

                  <h3 className="font-bold text-sm sm:text-base text-slate-900 mt-4 leading-snug">
                    {f.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 leading-relaxed font-normal">
                    {f.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
