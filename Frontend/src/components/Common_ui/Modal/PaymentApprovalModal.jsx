import { X, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";

export default function PaymentApprovalModal({
  isOpen,
  onClose,
  amount,
  formattedAmount,
  title,
  subtitle,
  onConfirmPayment,
  isSubmitting = false,
  currency = "₹",
  cancelLabel = "No, Cancel",
}) {
  if (!isOpen) return null;

  const displayAmount = formattedAmount || (amount != null ? `${currency}${amount}` : "");

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 flex items-center justify-center p-4 animate-in fade-in duration-200"
      style={{ zIndex: 2147483647 }}
    >
      <button
        type="button"
        aria-label="Close modal"
        onClick={() => {
          if (!isSubmitting) onClose?.();
        }}
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm cursor-default"
      />
      <div className="relative z-10 w-full max-w-[420px] bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-150 text-center animate-in zoom-in-95 duration-200 font-sans">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
          aria-label="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Confirming Payment
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          This will only take a few seconds.
        </p>

        {/* Golden Coin Icon matching Image B */}
        <div className="my-5 flex justify-center">
          <div className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-yellow-200 flex items-center justify-center shadow-lg shadow-amber-400/30 animate-pulse">
            <div className="w-14 h-14 rounded-full border-2 border-dashed border-amber-500/50 flex items-center justify-center">
              <span className="text-3xl font-extrabold text-amber-800">₹</span>
            </div>
          </div>
        </div>

        {/* Details Box */}
        {(displayAmount || title || subtitle) && (
          <div className="p-3.5 mb-5 rounded-2xl bg-slate-50 border border-slate-200/80 text-left">
            {displayAmount && (
              <div className="flex justify-between items-center text-xs text-slate-500">
                <span>Payment Amount</span>
                <span className="font-bold text-slate-900 text-base">{displayAmount}</span>
              </div>
            )}
            {title && (
              <div className="text-xs text-slate-700 font-semibold truncate mt-1">
                {title}
              </div>
            )}
            {subtitle && (
              <div className="text-[11px] text-slate-400 truncate">
                {subtitle}
              </div>
            )}
          </div>
        )}

        {/* Approval Actions: [Yes, Complete Payment] (Green with spinner) or [No, Cancel] (Outline) */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="flex-1 h-11 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onConfirmPayment}
            className="flex-1 h-11 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold text-xs sm:text-sm transition-all shadow-md shadow-emerald-600/20 active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Confirming...</span>
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Yes, Complete Payment</span>
              </span>
            )}
          </button>
        </div>

        <p className="mt-4 text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Secured by Razorpay • Instant Verification</span>
        </p>
      </div>
    </div>
  );
}
