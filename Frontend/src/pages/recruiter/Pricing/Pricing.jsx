import React, { useState } from "react";
import { Check, ArrowRight, Zap, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const FREE_FEATURES = [
  "5 job or internship posts per month",
  "30-day visibility per post",
  "Up to 50 applications per post",
  "Candidate profiles and applications",
  "Shortlisting and candidate status management",
  "Standard support",
];

const STARTER_FEATURES = [
  { text: "Unlimited applications per job posting", boldPart: "Unlimited applications" },
  { text: "Job promotion included to improve visibility", boldPart: "Job promotion included" },
  { text: "30-day job post visibility", boldPart: "" },
  { text: "Candidate profile and resume access", boldPart: "" },
  { text: "Featured job visibility", boldPart: "" },
  { text: "Shortlisting and candidate status management", boldPart: "" },
  { text: "Priority support", boldPart: "" },
];

const COMPARISON_ROWS = [
  {
    feature: "Price",
    free: "₹0/month",
    freeType: "text",
    freeClass: "text-slate-600 font-normal",
    starter: "₹2,999/job",
    starterType: "text",
    starterClass: "text-slate-900 font-bold",
  },
  {
    feature: "Job & internship posts",
    free: "5 per month",
    freeType: "text",
    freeClass: "text-slate-600 font-normal",
    starter: "Per paid posting",
    starterType: "text",
    starterClass: "text-slate-600 font-normal",
  },
  {
    feature: "Job visibility",
    free: "30 days",
    freeType: "text",
    freeClass: "text-slate-600 font-normal",
    starter: "30 days",
    starterType: "text",
    starterClass: "text-slate-600 font-normal",
  },
  {
    feature: "Application limit",
    free: "Up to 50 per post",
    freeType: "text",
    freeClass: "text-slate-600 font-normal",
    starter: "Unlimited",
    starterType: "text",
    starterClass: "text-slate-900 font-bold",
  },
  {
    feature: "Job promotion",
    free: "Not included",
    freeType: "text",
    freeClass: "text-slate-400 font-normal",
    starter: "Included",
    starterType: "check",
    starterClass: "text-emerald-600 font-semibold",
  },
  {
    feature: "Candidate profiles",
    free: "Included",
    freeType: "check",
    freeClass: "text-emerald-600 font-semibold",
    starter: "Included",
    starterType: "check",
    starterClass: "text-emerald-600 font-semibold",
  },
  {
    feature: "Resume access",
    free: "According to Free access rules",
    freeType: "text",
    freeClass: "text-slate-600 font-normal",
    starter: "Included",
    starterType: "check",
    starterClass: "text-emerald-600 font-semibold",
  },
  {
    feature: "Featured job visibility",
    free: "Included",
    freeType: "check",
    freeClass: "text-emerald-600 font-semibold",
    starter: "Included",
    starterType: "check",
    starterClass: "text-emerald-600 font-semibold",
  },
  {
    feature: "Shortlisting & status management",
    free: "Included",
    freeType: "check",
    freeClass: "text-emerald-600 font-semibold",
    starter: "Included",
    starterType: "check",
    starterClass: "text-emerald-600 font-semibold",
  },
  {
    feature: "Support",
    free: "Standard",
    freeType: "text",
    freeClass: "text-slate-600 font-normal",
    starter: "Priority",
    starterType: "text",
    starterClass: "text-emerald-600 font-semibold",
  },
];

const FAQS = [
  {
    question: "Is Starter a monthly subscription?",
    answer:
      "No. Starter costs ₹2,999 for each job posting, as a one-time payment. It is not a monthly subscription.",
  },
  {
    question: "How long will my job stay visible?",
    answer: "Both Free and Starter job posts remain visible for 30 days.",
  },
  {
    question: "What does unlimited applications mean?",
    answer:
      "Starter has no plan-based cap on applications per job. Actual applications depend on candidate interest.",
  },
  {
    question: "Can I continue using the Free plan?",
    answer:
      "Yes. You can continue posting within your Free plan allowance without purchasing Starter.",
  },
];

export default function Pricing() {
  const navigate = useNavigate();
  const [isStarterModalOpen, setIsStarterModalOpen] = useState(false);

  const handleStarterClick = () => {
    setIsStarterModalOpen(true);
  };

  const handleConfirmStarter = () => {
    setIsStarterModalOpen(false);
    toast.success("Proceeding to post a Starter job...");
    navigate("/recruiter/post-job", { state: { plan: "starter" } });
  };

  return (
    <div className="w-full space-y-7 font-inter pb-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Plans &amp; Pricing
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Find the right plan to connect with the talent your business needs.
          </p>
        </div>
        <div className="bg-white border border-slate-200/80 rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs self-start sm:self-center">
          Current Plan: <span className="font-bold text-slate-900">Free</span>
        </div>
      </div>

      {/* Pricing Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {/* Card 1: Free */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-6 shadow-2xs hover:border-slate-300 transition-colors flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Free</h3>
              <span className="text-xs text-slate-400 font-medium">Get started</span>
            </div>

            <div className="flex items-baseline gap-1 mt-3">
              <span className="text-3xl font-bold text-slate-900 tracking-tight">₹0</span>
              <span className="text-slate-400 text-xs sm:text-sm font-normal">/ month</span>
            </div>

            <p className="text-xs text-slate-500 mt-1.5 mb-5 leading-relaxed">
              Post jobs and internships with essential recruitment tools.
            </p>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-[11px] font-semibold text-slate-500 mb-3 tracking-wider uppercase">
                WHAT'S INCLUDED
              </p>
              <ul className="space-y-2.5">
                {FREE_FEATURES.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={() => navigate("/recruiter/post-job")}
              className="w-full py-2.5 rounded-xl border border-[#D0E2FF] text-[#1D61E7] font-semibold text-xs sm:text-sm hover:bg-blue-50/50 transition-all cursor-pointer text-center"
            >
              Post Jobs Free
            </button>
            <p className="text-center text-[11px] text-slate-400 mt-2">No payment required</p>
          </div>
        </div>

        {/* Card 2: Starter */}
        <div className="bg-white border-2 border-[#1D61E7] rounded-xl p-6 shadow-xs flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Starter</h3>
              <span className="bg-[#EEF4FF] text-[#1D61E7] border border-[#D0E2FF] text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wide">
                RECOMMENDED
              </span>
            </div>

            <div className="mt-3">
              <div className="text-3xl font-bold text-slate-900 tracking-tight">₹2,999</div>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Per job posting · One-time payment
              </p>
            </div>

            <p className="text-xs text-slate-500 mt-1.5 mb-5 leading-relaxed">
              Promote your job, expand your reach and manage applicants in one place.
            </p>

            <div className="border-t border-slate-100 pt-4">
              <p className="text-[11px] font-semibold text-[#1D61E7] mb-3 tracking-wider uppercase">
                EVERYTHING IN FREE, PLUS
              </p>
              <ul className="space-y-2.5">
                {STARTER_FEATURES.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600">
                    <div className="w-4 h-4 rounded-full bg-[#EBF2FE] text-[#1D61E7] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} strokeWidth={3} />
                    </div>
                    <span className="leading-snug">
                      {item.boldPart ? (
                        <>
                          <span className="font-bold text-slate-900">{item.boldPart}</span>
                          {item.text.replace(item.boldPart, "")}
                        </>
                      ) : (
                        item.text
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-2">
            <button
              type="button"
              onClick={handleStarterClick}
              className="w-full py-2.5 rounded-xl bg-[#1D61E7] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer text-center active:scale-[0.99] flex items-center justify-center gap-1.5"
            >
              <span>Post a Job with Starter</span>
              <ArrowRight size={15} />
            </button>
            <p className="text-center text-[11px] text-slate-400 mt-2">
              One-time fee for each paid job post
            </p>
          </div>
        </div>
      </div>

      {/* Compare Plans Section */}
      <div className="space-y-3.5">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 tracking-tight">Compare plans</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Everything you need to choose the right hiring option.
          </p>
        </div>

        {/* Comparison Table Card */}
        <div className="bg-white border border-slate-200/80 rounded-xl shadow-2xs overflow-hidden">
          {/* Table Header Row */}
          <div className="grid grid-cols-12 py-3 px-5 sm:px-6 bg-slate-50/70 border-b border-slate-100 text-[11px] font-semibold text-slate-400 tracking-wider uppercase">
            <div className="col-span-6 text-left">FEATURE</div>
            <div className="col-span-3 text-left">FREE</div>
            <div className="col-span-3 text-left">STARTER</div>
          </div>

          {/* Table Data Rows */}
          <div className="divide-y divide-slate-100 text-xs sm:text-sm">
            {COMPARISON_ROWS.map((row, index) => (
              <div
                key={index}
                className="grid grid-cols-12 py-3 px-5 sm:px-6 items-center hover:bg-slate-50/40 transition-colors"
              >
                {/* Feature Name */}
                <div className="col-span-6 text-slate-700 font-medium text-xs">
                  {row.feature}
                </div>

                {/* Free Value */}
                <div className="col-span-3 text-left text-xs">
                  {row.freeType === "check" ? (
                    <div className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                      <Check size={14} strokeWidth={2.5} />
                      <span>{row.free}</span>
                    </div>
                  ) : (
                    <span className={row.freeClass}>{row.free}</span>
                  )}
                </div>

                {/* Starter Value */}
                <div className="col-span-3 text-left text-xs">
                  {row.starterType === "check" ? (
                    <div className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                      <Check size={14} strokeWidth={2.5} />
                      <span>{row.starter}</span>
                    </div>
                  ) : (
                    <span className={row.starterClass}>{row.starter}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions Section */}
      <div className="space-y-3.5">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
            Frequently asked questions
          </h2>
        </div>

        {/* 2x2 FAQ Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200/80 rounded-xl p-5 shadow-2xs hover:border-slate-300 transition-colors"
            >
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">{faq.question}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        {/* Disclaimer / Notice Box */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-slate-500 leading-relaxed shadow-2xs">
          <Info size={15} className="text-slate-400 shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold text-slate-700">Note: </span>
            Starter pricing is charged per job posting. Each Starter post has 30-day visibility. Taxes,
            if applicable, will be shown before payment. Promotional placement and candidate access are
            subject to HireShala&apos;s platform policies.
          </p>
        </div>
      </div>

      {/* Starter Plan Modal */}
      {isStarterModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center shadow-xl relative animate-in fade-in zoom-in-95 duration-150 border border-slate-100">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-[#1D61E7] mx-auto mb-3.5">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1.5">Post a Job with Starter</h3>
            <p className="text-xs text-slate-500 mb-5 leading-relaxed">
              You are selecting the Starter plan at{" "}
              <span className="font-bold text-slate-800">₹2,999</span> per job post with unlimited
              applications, job promotion, and priority support.
            </p>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => setIsStarterModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmStarter}
                className="flex-1 py-2.5 rounded-xl bg-[#1D61E7] hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                Proceed to Post Job
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
