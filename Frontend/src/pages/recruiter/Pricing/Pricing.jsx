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
    "Up to 50 applications per post",
    "Candidate profiles and applications",
    "Shortlisting and candidate status management",
    "Standard support",
  ];

  const proFeatures = [
    { text: "10 posts per month", isBold: true },
    { text: "30-day visibility per post", isBold: false },
    { text: "Unlimited applications per post", isBold: true },
    { text: "Candidate profile and resume access", isBold: false },
    { text: "Shortlisting and candidate status management", isBold: false },
    { text: "Featured job visibility", isBold: false },
    { text: "Priority support", isBold: false },
  ];

  const comparisonRows = [
    {
      feature: "Monthly price",
      free: "₹0",
      freeClass: "text-slate-600 font-normal",
      pro: "₹2,999",
      proClass: "text-[#1D61E7] font-semibold",
    },
    {
      feature: "Posts per month",
      free: "5",
      freeClass: "text-slate-600 font-normal",
      pro: "10",
      proClass: "text-[#1D61E7] font-semibold",
    },
    {
      feature: "Visibility per post",
      free: "30 days",
      freeClass: "text-slate-600 font-normal",
      pro: "30 days",
      proClass: "text-slate-800 font-semibold",
    },
    {
      feature: "Applications",
      free: "Up to 50 per post",
      freeClass: "text-slate-600 font-normal",
      pro: "Unlimited per post",
      proClass: "text-[#1D61E7] font-semibold",
    },
    {
      feature: "Candidate profiles and resumes",
      free: "Included",
      freeClass: "text-emerald-600 font-semibold",
      pro: "Included",
      proClass: "text-emerald-600 font-semibold",
    },
    {
      feature: "Shortlisting and status management",
      free: "Included",
      freeClass: "text-emerald-600 font-semibold",
      pro: "Included",
      proClass: "text-emerald-600 font-semibold",
    },
    {
      feature: "Featured job visibility",
      free: "Not included",
      freeClass: "text-slate-500 font-normal",
      pro: "Included",
      proClass: "text-[#1D61E7] font-semibold",
    },
    {
      feature: "Support",
      free: "Standard",
      freeClass: "text-slate-600 font-normal",
      pro: "Priority",
      proClass: "text-[#1D61E7] font-semibold",
    },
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
        {/* Card 1: Free */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-2xs flex flex-col justify-between relative">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Free</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">₹0</span>
              <span className="text-slate-400 text-xs sm:text-sm font-medium">/ month</span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5 mb-4">
              Start hiring with essential recruitment tools.
            </p>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-[11px] font-bold text-slate-900 mb-3 tracking-wider">What's included</p>
              <ul className="space-y-2">
                {freeFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" />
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

        {/* Card 2: Hiring Pro (Featured) */}
        <div className="bg-white border-2 border-[#1D61E7] rounded-2xl p-5 sm:p-6 shadow-md flex flex-col justify-between relative">
          {/* Most Popular Badge */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#1D61E7] text-white text-[11px] font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-xs">
            MOST POPULAR
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Hiring Pro</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">₹2,999</span>
              <span className="text-slate-400 text-xs sm:text-sm font-medium">/ month</span>
            </div>
            <p className="text-xs text-slate-500 mt-1.5 mb-4">
              Hire at scale with more posts and unlimited applications.
            </p>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-[11px] font-bold text-slate-900 mb-3 tracking-wider">Everything in Free, plus</p>
              <ul className="space-y-2">
                {proFeatures.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span className={item.isBold ? "font-bold text-slate-900" : ""}>{item.text}</span>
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
          <div className="grid grid-cols-12 py-3 px-6 bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 tracking-wider uppercase">
            <div className="col-span-6">FEATURE</div>
            <div className="col-span-3 text-center">FREE</div>
            <div className="col-span-3 text-center">HIRING PRO</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-100 text-sm">
            {comparisonRows.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-12 py-3.5 px-6 items-center hover:bg-slate-50/40 transition-colors"
              >
                {/* Feature Name */}
                <div className="col-span-6 text-slate-600 font-normal">{row.feature}</div>

                {/* Free Value */}
                <div className={`col-span-3 text-center ${row.freeClass || "text-slate-600"}`}>
                  {row.free}
                </div>

                {/* Pro Value */}
                <div className={`col-span-3 text-center ${row.proClass || "text-slate-600"}`}>
                  {row.pro}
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
