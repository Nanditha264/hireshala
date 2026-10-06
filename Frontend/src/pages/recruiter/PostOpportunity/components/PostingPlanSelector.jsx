import React from "react";
import { Check } from "lucide-react";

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
      <div className="w-full bg-white rounded-2xl border border-[#E2E8F0] px-5 py-4 sm:px-6 sm:py-4 mb-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#EEF4FF] flex items-center justify-center text-[#1565C0] flex-shrink-0">
            <Check size={22} className="stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-base sm:text-[17px] font-bold text-gray-900 leading-snug">
              Free Posting This Month
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              {quota.total} free posts every month · {quota.appsPerPost} applications per post
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col justify-between items-end sm:items-end flex-shrink-0 text-right">
          <span className="text-xs sm:text-sm font-medium text-gray-500">
            {quota.used} / {quota.total} used
          </span>
          <span className={`text-xs sm:text-sm font-bold mt-0.5 ${quota.remaining > 0 ? 'text-[#16A34A]' : 'text-rose-600'}`}>
            {quota.remaining} free posts remaining
          </span>
        </div>
      </div>

      {/* ---------------- MAIN SELECTION CARD ---------------- */}
      <div className="w-full bg-white rounded-2xl sm:rounded-[24px] border border-[#E2E8F0] p-5 sm:p-8 shadow-sm">
        {/* 1. What do you want to post? */}
        <div className="mb-8">
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">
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
                  ? "border-[#1565C0] bg-white shadow-sm ring-1 ring-[#1565C0]"
                  : "border-[#E2E8F0] hover:border-gray-300 bg-white"
              }`}
            >
              <div>
                <h3 className="text-base font-bold text-gray-900">Job</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Full-time, Part-time or other job openings
                </p>
              </div>
              <div className="ml-4 flex-shrink-0 pt-0.5">
                {opportunityType === "job" ? (
                  <div className="w-6 h-6 rounded-full bg-[#1565C0] flex items-center justify-center text-white">
                    <Check size={14} className="stroke-[3]" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-[#CBD5E1]" />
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
                  ? "border-[#1565C0] bg-white shadow-sm ring-1 ring-[#1565C0]"
                  : "border-[#E2E8F0] hover:border-gray-300 bg-white"
              }`}
            >
              <div>
                <h3 className="text-base font-bold text-gray-900">Internship</h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Paid or unpaid internship opportunities
                </p>
              </div>
              <div className="ml-4 flex-shrink-0 pt-0.5">
                {opportunityType === "internship" ? (
                  <div className="w-6 h-6 rounded-full bg-[#1565C0] flex items-center justify-center text-white">
                    <Check size={14} className="stroke-[3]" />
                  </div>
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-[#CBD5E1]" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Select Posting Plan */}
        <div>
          <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
            2. Select Posting Plan
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mb-5">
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
                  ? "border-[#1565C0] bg-white shadow-sm ring-1 ring-[#1565C0]"
                  : "border-[#E2E8F0] hover:border-gray-300 bg-white"
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Free Post</h3>
                    <div className="text-3xl font-extrabold text-[#1565C0] my-1 tracking-tight">
                      ₹0
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-5">
                      Best for regular hiring
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0 pt-0.5">
                    {selectedPlan === "free" ? (
                      <div className="w-6 h-6 rounded-full bg-[#1565C0] flex items-center justify-center text-white">
                        <Check size={14} className="stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-[#CBD5E1]" />
                    )}
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[#16A34A] stroke-[2.5] flex-shrink-0" />
                    <span>{quota.total} free posts every month</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[#16A34A] stroke-[2.5] flex-shrink-0" />
                    <span>Up to {quota.appsPerPost} applications</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[#16A34A] stroke-[2.5] flex-shrink-0" />
                    <span>Job or Internship</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-1">
                <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold border ${
                  quota.remaining > 0
                    ? 'bg-[#EAF7EE] text-[#16A34A] border-[#C6EFD2]'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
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
                  ? "border-[#1565C0] bg-white shadow-sm ring-1 ring-[#1565C0]"
                  : "border-[#E2E8F0] hover:border-gray-300 bg-white"
              }`}
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-base font-bold text-gray-900">Premium Post</h3>
                    <div className="text-3xl font-extrabold text-[#1565C0] my-1 tracking-tight">
                      {quota.premiumPrice}
                    </div>
                    <p className="text-xs sm:text-sm text-gray-500 mb-5">
                      Best for high-volume hiring
                    </p>
                  </div>
                  <div className="ml-4 flex-shrink-0 pt-0.5">
                    {selectedPlan === "premium" ? (
                      <div className="w-6 h-6 rounded-full bg-[#1565C0] flex items-center justify-center text-white">
                        <Check size={14} className="stroke-[3]" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full border-2 border-[#CBD5E1]" />
                    )}
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[#16A34A] stroke-[2.5] flex-shrink-0" />
                    <span>1 job or internship post</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[#16A34A] stroke-[2.5] flex-shrink-0" />
                    <span>Up to {quota.premiumApps} applications</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-[#16A34A] stroke-[2.5] flex-shrink-0" />
                    <span>More applications per post</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-1">
                <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-[#F1F3F5] text-[#555A64] border border-[#E2E8F0]">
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
