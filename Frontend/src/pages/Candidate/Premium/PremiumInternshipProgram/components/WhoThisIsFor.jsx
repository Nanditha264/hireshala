import React from "react";
import { GraduationCap, Compass, TrendingUp, Briefcase, Users, CheckCircle2 } from "lucide-react";

const AUDIENCES = [
  {
    icon: GraduationCap,
    title: "College Students & Freshers",
    desc: "Transition smoothly from classroom theory into live engineering practices with production codebases.",
    color: "text-blue-600 bg-blue-50 border-blue-200/80",
    tags: ["Pre-Final / Final Year", "Fresh Graduates"],
  },
  {
    icon: Compass,
    title: "Career Starters & Seekers",
    desc: "Gain initial momentum with structured mentorship, building confidence to crack tough technical rounds.",
    color: "text-indigo-600 bg-indigo-50 border-indigo-200/80",
    tags: ["Early Career", "First Job / Internship"],
  },
  {
    icon: TrendingUp,
    title: "Struggling With Shortlists",
    desc: "Replace standard textbook projects with real partner company projects that catch recruiters' eyes.",
    color: "text-amber-600 bg-amber-50 border-amber-200/80",
    tags: ["ATS Resume Boost", "Verified Portfolio"],
  },
  {
    icon: Briefcase,
    title: "Lacking Practical Experience",
    desc: "Gain proof of work through verified experience letters, sprint ceremonies, and code collaboration.",
    color: "text-emerald-600 bg-emerald-50 border-emerald-200/80",
    tags: ["Hands-on Coding", "Agile Workflows"],
  },
];

export default function WhoThisIsFor() {
  return (
    <section className="w-full bg-slate-50/50 py-12 sm:py-16 select-none border-y border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/70 text-[#0046BD] text-xs font-semibold uppercase tracking-wider mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Target Profiles</span>
          </div>
          <h3 className="font-extrabold text-[#0046BD] text-2xl sm:text-3xl lg:text-4xl tracking-tight">
            Who Is This Program For?
          </h3>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            The Internship Program is tailored for ambitious learners who want to replace
            theory with real workplace experience and land verified opportunities.
          </p>
        </div>

        {/* 4 Responsive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {AUDIENCES.map((aud, idx) => {
            const Icon = aud.icon;
            return (
              <div
                key={idx}
                className="group rounded-2xl bg-white border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${aud.color}`}>
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>

                  <h4 className="font-bold text-base text-slate-900 group-hover:text-[#0046BD] transition-colors">
                    {aud.title}
                  </h4>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {aud.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {aud.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}