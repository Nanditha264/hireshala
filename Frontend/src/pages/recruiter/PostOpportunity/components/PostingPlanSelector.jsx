import React from "react";
import { Sparkles, Briefcase, GraduationCap, Crown, Zap, Check } from "lucide-react";

/**
 * PostingPlanSelector — Master-Tier Compact Command Bar
 * Pixel-perfect alignment, rich micro-interactions, glowing indicator dots,
 * and high-contrast typography designed for maximum clarity and aesthetic appeal.
 */
const PostingPlanSelector = ({
  opportunityType = "job", // 'job' | 'internship'
  onTypeChange,
  selectedPlan = "free", // 'free' | 'premium'
  onPlanChange,
  showOpportunityType = true,
  quota = {
    total: 5,
    used: 3,
    remaining: 2,
    appsPerPost: 50,
    premiumPrice: "₹2,999",
    premiumApps: "1,000",
  },
}) => {
  const freeRemainingCount = quota?.remaining ?? 2;
  const premiumPrice = quota?.premiumPrice || "₹2,999";

  const isJob = opportunityType === "job";
  const isInternship = opportunityType === "internship";

  const isFree = selectedPlan === "free";
  const isPremium = selectedPlan === "premium";

  return (
    <div className="relative w-full overflow-hidden bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(0,41,150,0.07)] p-2.5 sm:px-4 sm:py-2.5 mb-4 transition-all">
      {/* Top Subtle Gradient Edge */}
      <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-linear-to-r from-blue-600 via-[#003996] to-indigo-500" />

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* ================= 1. OPPORTUNITY TYPE SELECTOR (OPTIONAL) ================= */}
        {showOpportunityType && (
          <>
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#003996] ring-4 ring-blue-500/15" />
                <span className="text-xs font-bold text-slate-800 tracking-tight select-none">
                  Opportunity:
                </span>
              </div>

              <div className="inline-flex p-1 bg-slate-100/90 rounded-xl border border-slate-200/70 gap-1 shadow-2xs">
                {/* Job Toggle Button */}
                <button
                  type="button"
                  onClick={() => onTypeChange && onTypeChange("job")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 ${
                    isJob
                      ? "bg-[#003996] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                  }`}
                >
                  <Briefcase
                    size={13}
                    className={isJob ? "text-white" : "text-slate-400"}
                  />
                  <span>Job Opening</span>
                </button>

                {/* Internship Toggle Button */}
                <button
                  type="button"
                  onClick={() => onTypeChange && onTypeChange("internship")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer active:scale-95 ${
                    isInternship
                      ? "bg-[#003996] text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/70"
                  }`}
                >
                  <GraduationCap
                    size={14}
                    className={isInternship ? "text-white" : "text-slate-400"}
                  />
                  <span>Internship</span>
                </button>
              </div>
            </div>

            {/* Divider on desktop */}
            <div className="hidden lg:block h-6 w-px bg-slate-200/80" />
          </>
        )}

        {/* ================= 2. POSTING PLAN SELECTOR ================= */}
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold text-slate-800 tracking-tight select-none">
            Posting Plan:
          </span>

          <div className="inline-flex items-center gap-2">
            {/* Free Plan Pill */}
            <button
              type="button"
              onClick={() => onPlanChange && onPlanChange("free")}
              title="Standard free listing with up to 50 applications"
              className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer active:scale-95 ${
                isFree
                  ? "bg-blue-50/90 text-[#003996] border-[#003996] shadow-xs ring-3 ring-blue-500/15"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div
                className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                  isFree
                    ? "border-[#003996] bg-[#003996]"
                    : "border-slate-400 bg-white group-hover:border-slate-500"
                }`}
              >
                {isFree && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </div>

              <span>Free (₹0)</span>

              <span className="text-[10px] font-extrabold text-emerald-800 bg-emerald-100/90 px-2 py-0.5 rounded-full border border-emerald-300/80 flex items-center gap-1 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {freeRemainingCount} left
              </span>
            </button>

            {/* Premium Plan Pill */}
            <button
              type="button"
              onClick={() => onPlanChange && onPlanChange("premium")}
              title="Featured priority listing with up to 1,000 applications"
              className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 border cursor-pointer active:scale-95 ${
                isPremium
                  ? "bg-linear-to-r from-blue-50/90 via-indigo-50/90 to-purple-50/50 text-[#003996] border-indigo-600 shadow-xs ring-3 ring-indigo-500/15"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200 hover:border-slate-300"
              }`}
            >
              <div
                className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                  isPremium
                    ? "border-indigo-600 bg-indigo-600"
                    : "border-slate-400 bg-white group-hover:border-slate-500"
                }`}
              >
                {isPremium && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </div>

              <span>Premium ({premiumPrice})</span>

              <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100/90 px-2 py-0.5 rounded-full border border-amber-300/90 flex items-center gap-1 shadow-2xs">
                <Crown size={10} className="text-amber-600 fill-amber-500" />
                Featured
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostingPlanSelector;
