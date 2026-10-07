import React from "react";
import { Check } from "lucide-react";

/**
 * PostingPlanSelector — Simple & Chota (Ultra-compact & clean)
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
  const freePostsCount = quota.total ?? 5;
  const freeAppsCount = quota.appsPerPost ?? 50;
  const freeRemainingCount = quota.remaining ?? 2;
  const premiumPrice = quota.premiumPrice || "₹2,999";
  const premiumApps = quota.premiumApps || "1,000";

  return (
    <div className="w-full bg-white rounded-lg border border-slate-200/80 p-2.5 mb-2.5">
      {/* 1. What do you want to post? */}
      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100 text-xs">
        <span className="font-medium text-slate-700">
          What do you want to post?
        </span>
        <div className="flex items-center gap-4">
          <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 select-none">
            <input
              type="radio"
              name="opportunityType"
              value="job"
              checked={opportunityType === "job"}
              onChange={() => onTypeChange && onTypeChange("job")}
              className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span>Job</span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer font-medium text-slate-700 select-none">
            <input
              type="radio"
              name="opportunityType"
              value="internship"
              checked={opportunityType === "internship"}
              onChange={() => onTypeChange && onTypeChange("internship")}
              className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <span>Internship</span>
          </label>
        </div>
      </div>

      {/* 2. Select Posting Plan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {/* Free Post Card */}
        <div
          onClick={() => onPlanChange && onPlanChange("free")}
          className={`cursor-pointer rounded-md p-2 sm:p-2.5 border transition-colors flex flex-col justify-between ${
            selectedPlan === "free"
              ? "border-blue-500 bg-blue-50/25"
              : "border-slate-200 hover:border-slate-300 bg-white"
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="radio"
                  name="selectedPlan"
                  value="free"
                  checked={selectedPlan === "free"}
                  onChange={() => onPlanChange && onPlanChange("free")}
                  className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-xs font-semibold text-slate-900">Free Post</span>
                <span className="text-xs text-slate-500">(₹0)</span>
              </label>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-1.5 py-0.2 rounded font-medium">
                {freeRemainingCount} remaining
              </span>
            </div>

            <ul className="mt-1.5 space-y-0.5 text-[11px] text-slate-600">
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>Best for regular hiring</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>{freePostsCount} free posts every month</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>Up to {freeAppsCount} applications</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>Job or Internship</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Premium Post Card */}
        <div
          onClick={() => onPlanChange && onPlanChange("premium")}
          className={`cursor-pointer rounded-md p-2 sm:p-2.5 border transition-colors flex flex-col justify-between ${
            selectedPlan === "premium"
              ? "border-blue-500 bg-blue-50/25"
              : "border-slate-200 hover:border-slate-300 bg-white"
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
                <input
                  type="radio"
                  name="selectedPlan"
                  value="premium"
                  checked={selectedPlan === "premium"}
                  onChange={() => onPlanChange && onPlanChange("premium")}
                  className="w-3.5 h-3.5 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-xs font-semibold text-slate-900">Premium Post</span>
                <span className="text-xs font-medium text-blue-600">({premiumPrice})</span>
              </label>
              <span className="text-[10px] text-slate-600 bg-slate-100 border border-slate-200/60 px-1.5 py-0.2 rounded font-medium">
                {premiumPrice} / post
              </span>
            </div>

            <ul className="mt-1.5 space-y-0.5 text-[11px] text-slate-600">
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>Best for high-volume hiring</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>1 job or internship post</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>Up to {premiumApps} applications</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check size={11} className="text-emerald-600 shrink-0" />
                <span>More applications per post</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostingPlanSelector;
