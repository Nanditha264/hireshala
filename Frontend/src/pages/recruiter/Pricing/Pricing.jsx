import React, { useState } from "react";
import { Check, Minus, Sparkles, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Pricing() {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState("Free");
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  const freeFeatures = [
    "5 job or internship posts per month",
    "30-day visibility per post",
    "Up to 50 applications per job",
    "View candidate applications",
    "Candidate profile access",
    "Shortlist candidates",
    "Candidate status management",
    "Standard HireShala support",
  ];

  const proFeatures = [
    "10 job or internship posts per month",
    "30-day visibility per post",
    "Up to 1,000 applications per month",
    "View candidate applications",
    "Candidate profile access",
    "Shortlist candidates",
    "Candidate status management",
    "Featured job visibility",
    "Priority HireShala support",
  ];

  const comparisonRows = [
    { feature: "Monthly subscription", free: "₹0", pro: "₹2,999" },
    { feature: "Posts per month", free: "5", pro: "10" },
    { feature: "Visibility per post", free: "30 days", pro: "30 days" },
    { feature: "Application capacity", free: "Up to 50 / job", pro: "Up to 1,000 / month" },
    { feature: "Candidate profiles", free: true, pro: true },
    { feature: "Shortlisting", free: true, pro: true },
    { feature: "Candidate status management", free: true, pro: true },
    { feature: "Featured job visibility", free: false, pro: true },
    { feature: "Support", free: "Standard", pro: "Priority" },
  ];

  const handleUpgradeClick = () => {
    toast.success("Redirecting to Pro Plan checkout...");
    setIsUpgradeModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-6 lg:p-8 font-inter">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 max-w-5xl mx-auto">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Recruiter Pricing</h1>
          <p className="text-sm text-slate-500 mt-1">
            Choose the right plan for your hiring needs.
          </p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-full px-4 py-2 text-xs font-semibold text-slate-700 shadow-2xs self-start sm:self-center">
          Current Plan: <span className="font-bold text-slate-900">Free</span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8 items-stretch">
        {/* Card 1: FREE */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs flex flex-col justify-between relative">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">FREE</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">₹0</span>
              <span className="text-slate-400 text-xs sm:text-sm font-medium">/ month</span>
            </div>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Start hiring on HireShala with no monthly subscription.
            </p>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-[11px] font-bold text-slate-900 mb-3 uppercase tracking-wider">What's Included</p>
              <ul className="space-y-2">
                {freeFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Check size={14} className="text-[#1D61E7] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/recruiter/post-job")}
            className="w-full mt-6 py-2.5 rounded-xl border border-[#D0E2FF] text-[#1D61E7] font-semibold text-xs sm:text-sm hover:bg-blue-50/50 transition-all cursor-pointer text-center"
          >
            Post Jobs Free
          </button>
        </div>

        {/* Card 2: HIRING PRO (Featured) */}
        <div className="bg-white border-2 border-[#1D61E7] rounded-2xl p-5 sm:p-6 shadow-md flex flex-col justify-between relative">
          {/* Most Popular Badge */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1D61E7] text-white text-[10px] font-bold px-3.5 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
            MOST POPULAR
          </div>

          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">HIRING PRO</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">₹2,999</span>
              <span className="text-slate-400 text-xs sm:text-sm font-medium">/ month</span>
            </div>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              For companies hiring regularly and needing more posting capacity.
            </p>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-[11px] font-bold text-slate-900 mb-3 uppercase tracking-wider">Everything in Free, plus</p>
              <ul className="space-y-2">
                {proFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Check size={14} className="text-[#1D61E7] shrink-0 mt-0.5" />
                    <span className={idx >= 7 ? "font-medium text-slate-800" : ""}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            onClick={handleUpgradeClick}
            className="w-full mt-6 py-2.5 rounded-xl bg-[#1D61E7] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer text-center active:scale-[0.99]"
          >
            Upgrade to Pro
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* PLAN COMPARISON SECTION (Image 2)                         */}
      {/* ========================================================= */}
      <div className="max-w-5xl mx-auto mb-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Plan Comparison</h2>
          <p className="text-sm text-slate-500 mt-0.5">Compare the two HireShala recruiter plans.</p>
        </div>

        {/* Table Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl shadow-2xs overflow-hidden">
          {/* Header Row */}
          <div className="grid grid-cols-12 py-4 px-6 bg-slate-50/70 border-b border-slate-100 text-sm font-bold text-slate-800">
            <div className="col-span-6">Feature</div>
            <div className="col-span-3 text-center">Free</div>
            <div className="col-span-3 text-center">Hiring Pro</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100 text-sm">
            {comparisonRows.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-12 py-4 px-6 items-center text-slate-700 hover:bg-slate-50/40 transition-colors"
              >
                {/* Feature Name */}
                <div className="col-span-6 text-slate-600 font-normal">{row.feature}</div>

                {/* Free Value */}
                <div className="col-span-3 text-center text-slate-600">
                  {typeof row.free === "boolean" ? (
                    row.free ? (
                      <Check size={18} className="text-[#1D61E7] mx-auto" />
                    ) : (
                      <Minus size={18} className="text-slate-300 mx-auto" />
                    )
                  ) : (
                    row.free
                  )}
                </div>

                {/* Pro Value */}
                <div className="col-span-3 text-center text-slate-600">
                  {typeof row.pro === "boolean" ? (
                    row.pro ? (
                      <Check size={18} className="text-[#1D61E7] mx-auto" />
                    ) : (
                      <Minus size={18} className="text-slate-300 mx-auto" />
                    )
                  ) : (
                    row.pro
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Disclaimer Box */}
        <div className="bg-[#EEF4FF]/60 border border-[#D0E2FF] rounded-2xl p-4 mt-4 text-xs text-slate-600">
          <span className="font-bold text-slate-900">Application capacity:</span> Application limits are capacity limits. Actual applications depend on candidate interest and job visibility.
        </div>
      </div>

      {/* Upgrade Confirmation Modal */}
      {isUpgradeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center shadow-2xl relative">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-[#1D61E7] mx-auto mb-4">
              <Zap size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Upgrade to Hiring Pro</h3>
            <p className="text-sm text-slate-500 mb-6">
              You are upgrading to Hiring Pro plan at <span className="font-bold text-slate-800">₹2,999/month</span> for 10 posts and up to 1,000 monthly applications.
            </p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsUpgradeModalOpen(false)}
                className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsUpgradeModalOpen(false);
                  toast.success("Upgrade request submitted! Our team will contact you shortly.");
                }}
                className="flex-1 py-3 rounded-xl bg-[#1D61E7] hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors"
              >
                Confirm Upgrade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
