import React from "react";
import { Check, Sparkles } from "lucide-react";

/**
 * PostingPlanSelector component
 *
 * Renders:
 * 1. Top banner: Free Posting This Month statistics
 * 2. Selection card:
 *    - 1. What do you want to post? (Job vs Internship)
 *    - 2. Select Posting Plan (Free Post vs Premium Post)
 */
const PostingPlanSelector = ({
  opportunityType = "job", // 'job' | 'internship'
  onTypeChange,
  selectedPlan = "free", // 'free' | 'premium'
  onPlanChange,
  quota = {
    total: 5,
    used: 3,
    remaining: 2,
    appsPerPost: 50,
    premiumPrice: "₹2,999",
    premiumApps: "1,000",
  },
}) => {
  return (
    <div className="w-full mb-6">
      {/* ---------------- TOP BANNER: Free Posting This Month ---------------- */}
      <div className="w-full bg-white rounded-2xl border border-slate-200/80 border-t-[3.5px] border-t-[#003996] px-5 py-4 sm:px-6 sm:py-4 mb-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 text-[#003996] flex items-center justify-center flex-shrink-0">
            <Check size={22} className="stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug">
              Free Posting This Month
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {quota.total} free posts every month · {quota.appsPerPost} applications per post
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col justify-between items-end sm:items-end flex-shrink-0 text-right">
          <span className="text-xs sm:text-sm font-semibold text-slate-500">
            {quota.used} / {quota.total} used
          </span>
          <span className={`text-xs sm:text-sm font-bold mt-0.5 ${quota.remaining > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {quota.remaining} free posts remaining
          </span>
        </div>
      </div>

      {/* ---------------- MAIN SELECTION CARD ---------------- */}
      <div className="w-full bg-white rounded-2xl sm:rounded-[24px] border border-slate-200/80 p-5 sm:p-8 shadow-2xs">
        {/* 1. What do you want to post? */}
        <div className="mb-8">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-4">
            1. What do you want to post?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Job Option */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onTypeChange && onTypeChange("job")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onTypeChange && onTypeChange("job");
                }
              }}
              className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex items-start justify-between outline-none ${
                opportunityType === "job"
                  ? "border-[#003996] bg-blue-50/20 shadow-2xs ring-2 ring-[#003996]/15"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div>
                <h3 className="text-base font-bold text-slate-900">Job</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Full-time, Part-time or other permanent job openings
                </p>
              </div>
              <div className="ml-4 flex-shrink-0 pt-0.5">
                {opportunityType === "job" ? (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#003996] to-[#005DF6] flex items-center justify-center text-white shadow-2xs">
                    <Check size={14} className="stroke-[3]" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-slate-300" />
                )}
              </div>
            </div>

            {/* Internship Option */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onTypeChange && onTypeChange("internship")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onTypeChange && onTypeChange("internship");
                }
              }}
              className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex items-start justify-between outline-none ${
                opportunityType === "internship"
                  ? "border-[#003996] bg-blue-50/20 shadow-2xs ring-2 ring-[#003996]/15"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div>
                <h3 className="text-base font-bold text-slate-900">Internship</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Paid or stipend internship roles for students & freshers
                </p>
              </div>
              <div className="ml-4 flex-shrink-0 pt-0.5">
                {opportunityType === "internship" ? (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#003996] to-[#005DF6] flex items-center justify-center text-white shadow-2xs">
                    <Check size={14} className="stroke-[3]" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-slate-300" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Select Posting Plan */}
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
            2. Select Posting Plan
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mb-5">
            Choose how you want to publish this opportunity.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Free Post Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onPlanChange && onPlanChange("free")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onPlanChange && onPlanChange("free");
                }
              }}
              className={`cursor-pointer rounded-2xl p-5 sm:p-6 border-2 transition-all flex flex-col justify-between outline-none ${
                selectedPlan === "free"
                  ? "border-[#003996] bg-blue-50/20 shadow-2xs ring-2 ring-[#003996]/15"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">Free Post</h3>
                    <div className="text-3xl font-extrabold text-[#003996] my-1 tracking-tight">
                      ₹0
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mb-5">
                      Best for regular hiring needs
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0 pt-0.5">
                    {selectedPlan === "free" ? (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#003996] to-[#005DF6] flex items-center justify-center text-white shadow-2xs">
                        <Check size={14} className="stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-slate-300" />
                    )}
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-emerald-600 stroke-[2.5] flex-shrink-0" />
                    <span>{quota.total} free posts every month</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-emerald-600 stroke-[2.5] flex-shrink-0" />
                    <span>Up to {quota.appsPerPost} applications</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-emerald-600 stroke-[2.5] flex-shrink-0" />
                    <span>Job or Internship</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-1">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                  quota.remaining > 0
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60'
                    : 'bg-rose-50 text-rose-700 border-rose-200/60'
                }`}>
                  {quota.remaining > 0 ? `${quota.remaining} free posts remaining` : '0 free posts remaining (Limit reached)'}
                </span>
              </div>
            </div>

            {/* Premium Post Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => onPlanChange && onPlanChange("premium")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onPlanChange && onPlanChange("premium");
                }
              }}
              className={`cursor-pointer rounded-2xl p-5 sm:p-6 border-2 transition-all flex flex-col justify-between outline-none ${
                selectedPlan === "premium"
                  ? "border-[#003996] bg-blue-50/20 shadow-2xs ring-2 ring-[#003996]/15"
                  : "border-slate-200 hover:border-slate-300 bg-white"
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200/60 text-[11px] font-bold mb-1">
                      <Sparkles size={12} /> Featured
                    </div>
                    <h3 className="text-base font-bold text-slate-900">Premium Post</h3>
                    <div className="text-3xl font-extrabold text-[#003996] my-1 tracking-tight">
                      {quota.premiumPrice}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-500 mb-5">
                      Best for high-volume priority hiring
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0 pt-0.5">
                    {selectedPlan === "premium" ? (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#003996] to-[#005DF6] flex items-center justify-center text-white shadow-2xs">
                        <Check size={14} className="stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-slate-300" />
                    )}
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-emerald-600 stroke-[2.5] flex-shrink-0" />
                    <span>1 job or internship post</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-emerald-600 stroke-[2.5] flex-shrink-0" />
                    <span>Up to {quota.premiumApps} applications</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-emerald-600 stroke-[2.5] flex-shrink-0" />
                    <span>Top search placement & more reach</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-1">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200/60">
                  {quota.premiumPrice} per post
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostingPlanSelector;
