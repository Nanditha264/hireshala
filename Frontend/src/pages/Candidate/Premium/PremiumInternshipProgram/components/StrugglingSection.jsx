import React from "react";
import { HandHeart, FolderGit2, Users, Building2, Award, ArrowUpRight, Sparkles } from "lucide-react";

const HIGHLIGHT_CARDS = [
  {
    icon: FolderGit2,
    badge: "PRACTICAL CODE",
    title: "Live Production Projects",
    subtitle: "Real World Learning",
    desc: "Work on genuine production features, not generic classroom clone projects.",
    accent: "text-[#0046BD] bg-blue-50 border-blue-200/80 group-hover:bg-[#0046BD] group-hover:text-white",
  },
  {
    icon: Users,
    badge: "1-ON-1 SESSIONS",
    title: "Personalized Guidance",
    subtitle: "Expert Mentoring",
    desc: "Regular 1-on-1 code reviews and strategic advice from experienced tech leads.",
    accent: "text-indigo-600 bg-indigo-50 border-indigo-200/80 group-hover:bg-indigo-600 group-hover:text-white",
  },
  {
    icon: Building2,
    badge: "DIRECT PIPELINE",
    title: "Verified Opportunities",
    subtitle: "Industry Exposure",
    desc: "Direct interview pipelines with vetted partner startups and tech companies.",
    accent: "text-emerald-600 bg-emerald-50 border-emerald-200/80 group-hover:bg-emerald-600 group-hover:text-white",
  },
  {
    icon: Award,
    badge: "INTERVIEW READY",
    title: "Complete Career Support",
    subtitle: "Achieve Your Goals",
    desc: "ATS-optimized resume review, live mock interviews, and portfolio polish.",
    accent: "text-amber-600 bg-amber-50 border-amber-200/80 group-hover:bg-amber-600 group-hover:text-white",
  },
];

export default function StrugglingSection({ onHelp }) {
  return (
    <section className="w-full bg-white pt-10 pb-12 sm:pb-16 select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left: Info Card */}
        <div className="lg:col-span-5 w-full rounded-3xl bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/20 border border-blue-200/80 shadow-[0_4px_25px_rgba(0,70,189,0.06)] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/70 text-[#0046BD] text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span>Dedicated Placement Track</span>
            </div>

            <h3 className="font-extrabold text-[#0046BD] text-2xl sm:text-3xl lg:text-[34px] leading-tight tracking-tight">
              Struggling to find an internship?
            </h3>

            <p className="mt-4 font-normal text-sm sm:text-base leading-relaxed text-slate-600">
              Join the HireShala Internship Program and get hands-on support
              throughout your application journey. Our team connects you directly
              with hiring companies and coaches you at every step,
              maximizing your chances of securing a verified{" "}
              <span className="font-bold text-[#0046BD] bg-blue-50 px-1 py-0.5 rounded">
                internship within 30 days.
              </span>
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200/70">
            <button
              type="button"
              onClick={onHelp}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <HandHeart className="w-4 h-4 text-slate-950" />
              <span>WE'RE HERE TO HELP</span>
            </button>
          </div>
        </div>

        {/* Right: 2x2 Responsive Feature Bento Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {HIGHLIGHT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-2xl bg-white border border-slate-200/80 p-5 shadow-2xs hover:shadow-md hover:border-blue-300/80 transition-all duration-200 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors duration-200 ${card.accent}`}>
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100/70 px-2 py-0.5 rounded-md">
                      {card.badge}
                    </span>
                  </div>

                  <h4 className="font-bold text-base text-slate-900 leading-snug group-hover:text-[#0046BD] transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">
                    {card.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    {card.desc}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-end text-[#0046BD] opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}