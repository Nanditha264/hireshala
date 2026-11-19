import React from "react";
import { X, Check, ArrowRight, Zap, ShieldCheck, AlertCircle, Lock } from "lucide-react";
import usePostingQuota from "../../../../hooks/usePostingQuota";
import useProgramPricing from "../../../../hooks/useProgramPricing";

/**
 * PublishingPlanModal — Compact, Clean, Professional & Lightweight
 * Shows Free vs Per Job Post publishing options.
 * Disables Free option after 5 posts are used.
 */
const PublishingPlanModal = ({
  isOpen,
  onClose,
  onSelectPlan,
  opportunityType = "job",
  isSubmitting = false,
  freeLimit,
  usedCount,
  remainingCount,
  selectedPlan = "free",
}) => {
  const quota = usePostingQuota();
  const { paidJobPost } = useProgramPricing();
  const starterPriceDisplay = paidJobPost?.price
    ? `₹${Number(paidJobPost.price).toLocaleString("en-IN")}`
    : quota.paidPrice || "₹2,999";

  if (!isOpen) return null;

  const isJob = String(opportunityType).toLowerCase().includes("job");
  const typeLabel = isJob ? "Job" : "Internship";

  const totalLimit = freeLimit ?? quota.total ?? 5;
  const used = usedCount !== undefined ? usedCount : (quota.used ?? 0);
  const remaining = remainingCount !== undefined ? remainingCount : (quota.remaining ?? Math.max(0, totalLimit - used));
  
  // 5 post ke baad free wala disable
  const isFreeDisabled = used >= totalLimit || remaining <= 0;

  const getPlanCardClass = () => {
    if (isFreeDisabled || selectedPlan === "premium") {
      return "bg-white border-2 border-[#1D61E7] shadow-sm ring-2 ring-blue-50";
    }
    return "bg-white border border-[#1D61E7] shadow-2xs";
  };

  const getFreeCardClass = () => {
    if (isFreeDisabled) {
      return "bg-slate-50/70 border border-dashed border-slate-300 opacity-75";
    }
    return "bg-white border border-slate-200/90 hover:border-slate-300 shadow-2xs";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150 font-inter">
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={!isSubmitting ? onClose : undefined} />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-[720px] bg-white rounded-2xl shadow-xl p-5 sm:p-6 border border-slate-200/90 overflow-hidden z-10 animate-in zoom-in-95 duration-150 max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-700 hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer disabled:opacity-50"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="pr-8">
          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-[#1D61E7] border border-blue-200/60 uppercase tracking-wider mb-1.5">
            <Zap size={10} className="fill-[#1D61E7]" />
            <span>Publishing Options</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
            Choose how to publish your {typeLabel}
          </h2>
          <p className="text-xs text-slate-500 font-normal mt-0.5 leading-relaxed">
            {isFreeDisabled ? (
              <span className="text-rose-600 font-medium">
                Monthly free limit reached ({totalLimit}/{totalLimit}). Choose Per {typeLabel} Post to publish.
              </span>
            ) : (
              <>
                Select <span className="font-medium text-slate-700">Free Plan</span> ({remaining} left this month) or <span className="font-medium text-slate-700">Per {typeLabel} Post</span> for unlimited reach.
              </>
            )}
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5 items-stretch">
          {/* ================= CARD 1: FREE PLAN ================= */}
          <div
            className={`relative rounded-xl p-4 sm:p-4.5 flex flex-col justify-between transition-all ${getFreeCardClass()}`}
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                  Monthly Allowance
                </span>
                {isFreeDisabled ? (
                  <span className="text-[10px] font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200 flex items-center gap-1">
                    <Lock size={10} />
                    <span>Exhausted ({used}/{totalLimit})</span>
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                    {remaining} left
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                <span>Free Plan</span>
                {isFreeDisabled && (
                  <span className="text-[10px] font-medium text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200/60">
                    Disabled
                  </span>
                )}
              </h3>

              <div className="flex items-baseline gap-1 mb-1.5">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">₹0</span>
                <span className="text-xs text-slate-400 font-normal">/ post</span>
              </div>

              <p className="text-[11.5px] text-slate-500 leading-snug pb-3 border-b border-slate-100">
                Essential recruitment tools using your monthly allowance.
              </p>

              {/* Disabled Alert */}
              {isFreeDisabled && (
                <div className="bg-rose-50/80 border border-rose-200/70 rounded-lg p-2.5 my-2.5 flex items-start gap-1.5 text-[11px] text-rose-700 leading-tight">
                  <AlertCircle size={13} className="text-rose-600 shrink-0 mt-0.5" />
                  <p>
                    All {totalLimit} free postings used for this month. 5 post ke baad free option disable ho jata hai.
                  </p>
                </div>
              )}

              {/* Features List */}
              <ul className={`space-y-2 py-3 text-[11.5px] ${isFreeDisabled ? "text-slate-400" : "text-slate-600"}`}>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>5 posts per month limit</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>30-day visibility per post</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Up to 50 applications per post</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Candidate profiles &amp; status management</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Standard support</span>
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <div className="pt-2 border-t border-slate-100 mt-1">
              {isFreeDisabled ? (
                <div>
                  <button
                    type="button"
                    disabled={true}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 bg-slate-100 text-slate-400 font-medium text-xs cursor-not-allowed flex items-center justify-center gap-1.5"
                  >
                    <Lock size={12} />
                    <span>Free Limit Reached ({used}/{totalLimit})</span>
                  </button>
                  <p className="text-center text-[10px] text-rose-500 font-medium mt-1">
                    Free option disabled
                  </p>
                </div>
              ) : (
                <div>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => onSelectPlan("free")}
                    className="w-full h-9 px-3 rounded-lg border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-all shadow-2xs cursor-pointer active:scale-98 disabled:opacity-50 text-center"
                  >
                    Continue with Free ({remaining} left)
                  </button>
                  <p className="text-center text-[10px] text-slate-400 mt-1">
                    No payment required
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* ================= CARD 2: PER JOB POST (STARTER) ================= */}
          <div
            className={`relative rounded-xl p-4 sm:p-4.5 flex flex-col justify-between transition-all ${getPlanCardClass()}`}
          >
            {/* Top-Right Badge */}
            <div className="absolute -top-2.5 right-4 bg-[#1D61E7] text-white text-[9.5px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs flex items-center gap-1">
              <Zap size={9} className="fill-white" />
              <span>{isFreeDisabled ? "Available" : "Recommended"}</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-semibold text-[#1D61E7] uppercase tracking-wider">
                  Starter Plan
                </span>
                <span className="text-[10px] font-semibold text-[#1D61E7] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200/60">
                  Per Paid Post
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mb-1">
                Per {isJob ? "Job" : "Internship"} Post
              </h3>

              <div className="flex items-baseline gap-1 mb-1.5">
                <span className="text-2xl font-bold text-slate-900 tracking-tight">{starterPriceDisplay}</span>
                <span className="text-xs text-slate-400 font-normal">
                  / {isJob ? "job" : "internship"}
                </span>
              </div>

              <p className="text-[11.5px] text-slate-500 leading-snug pb-3 border-b border-slate-100">
                Single one-time payment. Not a monthly subscription.
              </p>

              {/* Features List */}
              <ul className="space-y-2 py-3 text-[11.5px] text-slate-700">
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-slate-900">Unlimited applications</strong> per post
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-semibold text-slate-900">Promotion included</strong> for visibility
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Featured {typeLabel.toLowerCase()} visibility on search</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Candidate profile &amp; resume access</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check size={13} strokeWidth={2.5} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>30-day active visibility + Priority support</span>
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <div className="pt-2 border-t border-slate-100 mt-1">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => onSelectPlan("premium")}
                className="w-full h-9 px-3 rounded-lg bg-[#1D61E7] hover:bg-blue-700 text-white font-semibold text-xs transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-98 disabled:opacity-50 text-center"
              >
                <span>Choose Per {isJob ? "Job" : "Internship"} Post ({starterPriceDisplay})</span>
                <ArrowRight size={13} />
              </button>
              <p className="text-center text-[10px] text-slate-400 mt-1">
                Taxes shown before payment
              </p>
            </div>
          </div>
        </div>

        {/* Modal Bottom Note */}
        <div className="bg-slate-50 border border-slate-200/70 rounded-lg p-2.5 flex items-start gap-2 mt-4 text-[10.5px] text-slate-500 leading-snug">
          <ShieldCheck size={13} className="text-[#1D61E7] shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold text-slate-700">Note: </span>
            Starter pricing is charged per {typeLabel.toLowerCase()} post with 30-day visibility. Promotional placement and candidate access are subject to HireShala platform policies.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PublishingPlanModal;
