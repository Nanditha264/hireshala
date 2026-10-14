import React from "react";
import { X, Check, ArrowRight } from "lucide-react";

/**
 * PublishingPlanModal — "Choose your publishing plan" modal
 * Appears when recruiter clicks "Publish Job" or "Publish Internship".
 *
 * Props:
 *  - isOpen: boolean
 *  - onClose: () => void
 *  - onSelectPlan: (plan: 'free' | 'premium') => void
 *  - opportunityType: 'job' | 'internship'
 *  - isSubmitting: boolean
 */
const PublishingPlanModal = ({
  isOpen,
  onClose,
  onSelectPlan,
  opportunityType = "internship",
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  const isJob = String(opportunityType).toLowerCase().includes("job");
  const typeLabel = isJob ? "job" : "internship";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Background click to close */}
      <div className="absolute inset-0" onClick={!isSubmitting ? onClose : undefined} />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-[800px] bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-9 border border-slate-100 overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close modal"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 w-9 h-9 rounded-xl border border-slate-200 text-slate-400 hover:text-slate-700 hover:border-slate-300 hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div>
          <span className="block text-[11px] font-extrabold text-[#155EEF] tracking-widest uppercase mb-1">
            HireShala · Publishing Options
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Choose your publishing plan
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1 leading-relaxed">
            Select how you want to publish this {typeLabel}. You can review your choice before continuing.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-6 sm:mt-8">
          {/* ================= FREE PLAN CARD ================= */}
          <div className="relative bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 flex flex-col justify-between hover:border-slate-300 transition-all">
            <div>
              <span className="block text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-1">
                Essential
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2.5">Free Plan</h3>

              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  ₹0
                </span>
                <span className="text-xs text-slate-400 font-semibold">/ post</span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed pb-5 border-b border-slate-100">
                Publish using your available free opportunity quota.
              </p>

              {/* Features List */}
              <ul className="space-y-3 py-5 text-xs text-slate-600">
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>No publishing fee</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>Standard listing visibility</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>Up to 50 applications per post</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>Subject to your monthly free-post limit</span>
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onSelectPlan("free")}
              className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer active:scale-98 disabled:opacity-50"
            >
              Continue with Free
            </button>
          </div>

          {/* ================= PREMIUM PLAN CARD ================= */}
          <div className="relative bg-white rounded-2xl border-2 border-blue-600 p-5 sm:p-6 flex flex-col justify-between shadow-xs transition-all">
            {/* Top-Right Tag */}
            <div className="absolute -top-3 right-6 bg-[#003996] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Premium Option
            </div>

            <div>
              <span className="block text-[11px] font-bold text-blue-600 tracking-wider uppercase mb-1">
                More Reach
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2.5">Premium Plan</h3>

              <div className="flex items-baseline gap-1.5 mb-2">
                <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                  ₹2,999
                </span>
                <span className="text-xs text-slate-400 font-semibold">
                  / {isJob ? "job post" : "post"}
                </span>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed pb-5 border-b border-slate-100">
                For recruiters who want greater reach and more applications.
              </p>

              {/* Features List */}
              <ul className="space-y-3 py-5 text-xs text-slate-600">
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>Featured opportunity visibility</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>Up to 1,000 applications per post</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>Enhanced candidate reach</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} strokeWidth={2.5} className="text-emerald-600 shrink-0" />
                  <span>Payment required before publishing</span>
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => onSelectPlan("premium")}
              className="w-full py-3 px-4 rounded-xl bg-[#003996] hover:bg-[#002D7A] text-white font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 disabled:opacity-50"
            >
              <span>Choose Premium</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Modal Bottom Note */}
        <p className="text-center text-xs text-slate-400 mt-6 select-none">
          Your {typeLabel} details remain in this form while you choose a plan.
        </p>
      </div>
    </div>
  );
};

export default PublishingPlanModal;
