import { useState, useEffect, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Briefcase,
  Clock,
  ShieldCheck,
  Bell,
  Handshake,
  CreditCard,
  Info,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import { getCandidateProfile } from "../../../services/candidate/candidateServices";
import {
  getManagedPaymentQuote,
  createManagedPaymentOrder,
  verifyManagedPayment,
} from "../../../services/candidate/managedPaymentApi";
import { loadRazorpay } from "../../../utils/helper/loadRazorpay";
import { tokenStorage } from "../../../utils/helper/tokenStorage";

const formatRupees = (value) =>
  `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const looksLikeInternship = (opportunity) =>
  String(opportunity?.opportunityType || opportunity?.type || opportunity?.category || opportunity?.applicationType || "")
    .toLowerCase()
    .includes("intern");

/**
 * ConfirmManagedHiringModal
 * Premium (Managed) opportunity application fee popup.
 *
 * Flow (everything about money is decided and verified by the backend):
 *  1. On open: GET quote  -> shows the real fee from the backend (or "already paid").
 *  2. Pay click: POST order -> opens Razorpay Checkout with the backend order.
 *  3. Checkout success: POST verify -> only after the backend confirms do we call
 *     onConfirmSuccess (which continues to the apply form).
 *
 * Props:
 *  - opportunityType: "JOB" | "INTERNSHIP" (derived from the opportunity when omitted)
 */
export default function ConfirmManagedHiringModal({
  isOpen,
  onClose,
  opportunity = null,
  userName = "",
  opportunityType: opportunityTypeProp = null,
  onConfirmSuccess,
}) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dynamicUserName, setDynamicUserName] = useState(userName || "");

  // Payment state
  const [quote, setQuote] = useState(null);
  const [quoteStatus, setQuoteStatus] = useState("idle"); // idle | loading | ready | error | login
  const [quoteError, setQuoteError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(null); // checkout result still to be verified
  const isMountedRef = useRef(true);
  const isBusyRef = useRef(false);

  const isBusy = isSubmitting || isVerifying;

  const targetId = opportunity?._id || opportunity?.id || null;
  const targetType = opportunityTypeProp || (looksLikeInternship(opportunity) ? "INTERNSHIP" : "JOB");

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    isBusyRef.current = isBusy;
  }, [isBusy]);

  const loadQuote = useCallback(async ({ reset = false } = {}) => {
    if (reset) {
      setPendingVerification(null);
      setQuote(null);
    }
    if (!targetId) {
      setQuoteStatus("error");
      setQuoteError("This opportunity cannot be applied to right now.");
      return;
    }
    if (!tokenStorage.hasToken()) {
      setQuoteStatus("login");
      return;
    }

    setQuoteStatus("loading");
    setQuoteError("");
    const result = await getManagedPaymentQuote({
      opportunityType: targetType,
      opportunityId: targetId,
    });
    if (!isMountedRef.current) return;

    const data = result?.data?.data;
    if (!result.success || !data) {
      setQuoteStatus("error");
      setQuoteError(result?.message || "Could not load the application fee.");
      return;
    }
    setQuote(data);
    setQuoteStatus("ready");
  }, [targetId, targetType]);

  useEffect(() => {
    if (!isOpen) return undefined;
    let cancelled = false;
    // Start on the next tick so state is not set synchronously inside the effect body
    Promise.resolve().then(() => {
      if (!cancelled) loadQuote({ reset: true });
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, loadQuote]);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen && !isBusyRef.current) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Dynamically load candidate profile name if not passed via props
  useEffect(() => {
    if (isOpen) {
      if (userName) {
        setDynamicUserName(userName);
        return;
      }

      // Check localStorage first
      const storedName =
        localStorage.getItem("candidateName") ||
        localStorage.getItem("userName");

      if (storedName) {
        setDynamicUserName(storedName);
        return;
      }

      try {
        const userObjStr =
          localStorage.getItem("user") ||
          localStorage.getItem("candidateProfile") ||
          localStorage.getItem("candidate");
        if (userObjStr) {
          const userObj = JSON.parse(userObjStr);
          const fullName =
            userObj?.name ||
            userObj?.fullName ||
            `${userObj?.firstName || ""} ${userObj?.lastName || ""}`.trim();
          if (fullName) {
            setDynamicUserName(fullName);
            return;
          }
        }
      } catch (e) {
        // Safe JSON parse fallback
      }

      // API fallback
      getCandidateProfile()
        .then((res) => {
          if (res?.success) {
            const p = res.data?.data || res.data;
            const fetchedName =
              p?.fullName ||
              p?.name ||
              `${p?.firstName || ""} ${p?.lastName || ""}`.trim();
            if (fetchedName) {
              setDynamicUserName(fetchedName);
              localStorage.setItem("candidateName", fetchedName);
            }
          }
        })
        .catch(() => {});
    }
  }, [userName, isOpen]);

  if (!isOpen) return null;

  // Extract dynamic opportunity details
  const roleTitle =
    opportunity?.title ||
    opportunity?.jobTitle ||
    opportunity?.internshipTitle ||
    opportunity?.roleTitle ||
    opportunity?.role ||
    opportunity?.profile ||
    opportunity?.designation ||
    "Premium Opportunity";

  const isInternship =
    String(opportunity?.opportunityType || opportunity?.type || opportunity?.category || "")
      .toLowerCase()
      .includes("intern") ||
    String(opportunity?.applicationType || "")
      .toLowerCase()
      .includes("intern");

  const opportunityBadge = isInternship
    ? "Premium Internship Opportunity"
    : "Premium Job Opportunity";

  const workType =
    opportunity?.workMode ||
    opportunity?.workType ||
    opportunity?.jobType ||
    opportunity?.employmentType ||
    opportunity?.timing ||
    "Not Provided";

  const experienceText =
    opportunity?.experience ||
    opportunity?.experienceRequired ||
    opportunity?.experienceLevel ||
    "Not Provided";

  const handleClose = () => {
    if (isBusyRef.current) return; // do not close while a payment is being processed
    onClose?.();
  };

  const finishSuccess = () => {
    if (onConfirmSuccess) {
      onConfirmSuccess(opportunity);
    }
    onClose?.();
  };

  const verifyCheckoutResult = async (checkoutResult) => {
    setIsVerifying(true);
    const result = await verifyManagedPayment({
      razorpay_order_id: checkoutResult.razorpay_order_id,
      razorpay_payment_id: checkoutResult.razorpay_payment_id,
      razorpay_signature: checkoutResult.razorpay_signature,
    });
    if (!isMountedRef.current) return;
    setIsVerifying(false);

    if (!result.success) {
      // Money may already be taken: keep the details so the candidate can retry verification
      setPendingVerification(checkoutResult);
      toast.error(
        result?.message ||
          "We could not confirm your payment yet. Please retry. Your payment is safe.",
        { duration: 6000 }
      );
      return;
    }

    setPendingVerification(null);
    toast.success("Payment successful. Continue with your application.", {
      duration: 4000,
      style: {
        background: "#0047BA",
        color: "#fff",
        borderRadius: "14px",
        fontWeight: "bold",
        fontSize: "14px",
      },
    });
    finishSuccess();
  };

  const handleContinueAndPay = async () => {
    if (isBusyRef.current) return;

    // Retry a verification that failed after the candidate already paid
    if (pendingVerification) {
      await verifyCheckoutResult(pendingVerification);
      return;
    }

    // Nothing to pay: fee already paid earlier, or this opportunity is not a paid one
    if (quote?.alreadyApplied) {
      toast.success("You have already applied for this opportunity.");
      onClose?.();
      return;
    }
    if (quote?.alreadyPaid || quote?.paymentRequired === false) {
      finishSuccess();
      return;
    }

    setIsSubmitting(true);
    try {
      const sdkLoaded = await loadRazorpay();
      if (!sdkLoaded) {
        toast.error("Could not load the payment window. Check your internet and try again.");
        setIsSubmitting(false);
        return;
      }

      const orderResult = await createManagedPaymentOrder({
        opportunityType: targetType,
        opportunityId: targetId,
      });
      const order = orderResult?.data?.data;

      if (!orderResult.success || !order?.id) {
        toast.error(orderResult?.message || "Could not start the payment. Please try again.");
        // The state may have changed (already paid, already applied), so refresh the quote
        loadQuote();
        setIsSubmitting(false);
        return;
      }

      // The backend sends its public key id with the order; the env value is only a fallback
      const razorpayKey = order.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        toast.error("Online payment is not available right now. Please try again later.");
        setIsSubmitting(false);
        return;
      }

      const checkout = new window.Razorpay({
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,
        name: "Hireshala",
        description: `Application fee: ${roleTitle}`,
        prefill: { name: dynamicUserName || undefined },
        theme: { color: "#0047BA" },
        handler: (checkoutResult) => {
          // Razorpay closes its window; from here the backend decides if the payment is valid
          setIsSubmitting(false);
          verifyCheckoutResult(checkoutResult);
        },
        modal: {
          ondismiss: () => {
            if (!isMountedRef.current) return;
            setIsSubmitting(false);
            toast("Payment cancelled. You have not been charged.");
          },
        },
      });

      checkout.on("payment.failed", (response) => {
        toast.error(response?.error?.description || "Payment failed. Please try again.");
      });

      checkout.open();
    } catch (err) {
      console.error("Premium opportunity payment error:", err);
      toast.error("Something went wrong while starting the payment. Please try again.");
      setIsSubmitting(false);
    }
  };

  const feeLabel =
    quoteStatus === "loading" || quoteStatus === "idle"
      ? "Loading..."
      : quoteStatus === "ready" && quote?.paymentRequired !== false
        ? formatRupees(quote?.amount)
        : quoteStatus === "ready"
          ? "No fee"
          : "Not available";

  const canPay = quoteStatus === "ready";

  const payButtonLabel = pendingVerification
    ? "Retry payment confirmation"
    : quote?.alreadyApplied
      ? "Already applied"
      : quote?.alreadyPaid || quote?.paymentRequired === false
        ? "Continue to Apply"
        : `Proceed to Pay ${feeLabel}`;

  const handlePolicyClick = (e) => {
    e.preventDefault();
    onClose?.();
    navigate("/candidate/help-support");
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={handleClose}
    >
      {/* Modal Card */}
      <div
        className="relative w-full max-w-[480px] bg-white rounded-[22px] shadow-2xl overflow-hidden transform transition-all animate-in zoom-in-95 duration-200 font-inter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Deep Royal Blue with ambient curve glow */}
        <div className="relative bg-[#0047BA] px-6 py-5 text-white overflow-hidden">
          {/* Background curved glow decoration */}
          <div
            className="absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none opacity-20"
            style={{
              background: "radial-gradient(circle, #60A5FA 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-0 right-10 w-40 h-24 rounded-full pointer-events-none opacity-15"
            style={{
              background: "radial-gradient(circle, #93C5FD 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <ShieldCheck
                className="w-10 h-10 text-white shrink-0 stroke-[2.2]"
              />
              <div className="min-w-0">
                <h3 className="text-[19px] sm:text-[21px] font-bold text-white tracking-tight leading-snug truncate">
                  Confirm Your Application
                </h3>
                <p className="text-[13px] sm:text-[14px] text-blue-100/90 font-normal mt-0.5 truncate">
                  Hireshala Premium Opportunities
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              disabled={isBusy}
              className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition cursor-pointer shrink-0 mt-0.5"
              aria-label="Close modal"
            >
              <X size={20} strokeWidth={2.2} />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 pt-5 bg-white space-y-4">
          {/* Role Header & Metadata */}
          <div>
            <h4 className="text-[19px] sm:text-[20px] font-bold text-[#0F172A] leading-snug">
              {roleTitle}
            </h4>

            <div className="flex flex-wrap items-center gap-2 mt-2 text-[12px] sm:text-[13px] text-[#334155] font-medium">
              <div className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#0047BA]" strokeWidth={2} />
                <span>{opportunityBadge}</span>
              </div>
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0047BA]" strokeWidth={2} />
                <span>{workType}</span>
              </div>
              <span className="text-slate-300">|</span>
              <div className="flex items-center gap-1.5">
                {/* 3-bar experience indicator */}
                <svg
                  className="w-3.5 h-3.5 text-[#0047BA]"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <rect x="2" y="9" width="2.5" height="5" rx="1" />
                  <rect x="6.75" y="6" width="2.5" height="8" rx="1" />
                  <rect x="11.5" y="3" width="2.5" height="11" rx="1" />
                </svg>
                <span>{experienceText}</span>
              </div>
            </div>

            <p className="text-[13px] text-slate-500 mt-2 font-normal">
              Review your application benefits and fee before continuing.
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-slate-100" />

          {/* Your Premium Benefits */}
          <div>
            <h5 className="text-[15px] font-bold text-[#0F172A] mb-3">
              Your Premium Benefits
            </h5>

            <div className="space-y-3.5">
              {/* Benefit 1 */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#EBF7F2] text-[#00875A] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-5 h-5 text-[#00875A]" strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#0F172A] leading-tight">
                    100% Interview Guarantee
                  </p>
                  <p className="text-[12px] sm:text-[13px] text-slate-500 mt-0.5 leading-normal">
                    A guaranteed interview opportunity under the applicable program terms.
                  </p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#EBF7F2] text-[#00875A] flex items-center justify-center shrink-0 mt-0.5">
                  <Bell className="w-5 h-5 text-[#00875A]" strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#0F172A] leading-tight">
                    Selection & Rejection Updates
                  </p>
                  <p className="text-[12px] sm:text-[13px] text-slate-500 mt-0.5 leading-normal">
                    Receive updates on your application status.
                  </p>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#EBF7F2] text-[#00875A] flex items-center justify-center shrink-0 mt-0.5">
                  <Handshake className="w-5 h-5 text-[#00875A]" strokeWidth={2.2} />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-[#0F172A] leading-tight">
                    Onboarding Support
                  </p>
                  <p className="text-[12px] sm:text-[13px] text-slate-500 mt-0.5 leading-normal">
                    Get guidance through the onboarding process if you are selected.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Application Fee Box */}
          <div className="bg-[#EFF6FF] rounded-[16px] p-4 flex items-center justify-between border border-[#DBEAFE]/60">
            <div>
              <span className="text-[12px] sm:text-[13px] text-[#475569] font-medium block">
                Application fee
              </span>
              <div className="text-[26px] sm:text-[28px] font-bold text-[#0047BA] leading-tight my-0.5">
                {feeLabel}
              </div>
              <span className="text-[11px] sm:text-[12px] text-slate-500 font-normal">
                One opportunity · One application
              </span>
            </div>
            <div className="text-[#0047BA] pr-1 shrink-0">
              <CreditCard className="w-10 h-10 stroke-[1.8]" />
            </div>
          </div>

          {/* Payment status messages */}
          {quoteStatus === "login" && (
            <p className="text-[12px] sm:text-[13px] text-slate-600 -mt-3" role="status">
              Please log in as a candidate to apply and pay the application fee.
            </p>
          )}
          {quoteStatus === "error" && (
            <div className="-mt-3 flex items-center justify-between gap-3 text-[12px] sm:text-[13px] text-red-600" role="alert">
              <span>{quoteError}</span>
              <button
                type="button"
                onClick={loadQuote}
                className="shrink-0 font-semibold text-[#0047BA] hover:underline cursor-pointer"
              >
                Retry
              </button>
            </div>
          )}
          {pendingVerification && (
            <p className="text-[12px] sm:text-[13px] text-amber-700 -mt-3" role="alert">
              Your payment went through but we could not confirm it yet. Tap the button below to
              confirm it. You will not be charged again. Reference: {pendingVerification.razorpay_payment_id}
            </p>
          )}
          {quote?.alreadyPaid && !quote?.alreadyApplied && !pendingVerification && (
            <p className="text-[12px] sm:text-[13px] text-green-700 -mt-3" role="status">
              You have already paid the fee for this opportunity. Continue to complete your application.
            </p>
          )}

          {/* Terms & Refund Disclaimer */}
          <div className="flex items-start gap-2.5 pt-1">
            <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" strokeWidth={2} />
            <div className="text-[11px] sm:text-[12px] text-slate-600 leading-normal">
              <span>
                The fee covers your application to this opportunity only. It does not guarantee selection or a job offer. Please review the guarantee and refund terms before payment.
              </span>
              <div>
                <button
                  type="button"
                  onClick={handlePolicyClick}
                  className="text-[#0047BA] font-semibold hover:underline inline-flex items-center gap-1 mt-1 text-[11px] sm:text-[12px] cursor-pointer"
                >
                  <span>View Guarantee & Refund Policy</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              disabled={isBusy}
              className="w-1/2 h-[46px] rounded-[10px] border border-[#0047BA] text-[#0047BA] font-semibold text-[14px] hover:bg-blue-50/50 transition cursor-pointer flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Cancel
            </button>

            {quoteStatus === "login" ? (
              <button
                type="button"
                onClick={() => {
                  onClose?.();
                  navigate("/candidate-login");
                }}
                className="w-1/2 h-[46px] rounded-[10px] bg-[#0047BA] hover:bg-[#003896] text-white font-semibold text-[14px] transition shadow-xs active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Log in to continue</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={isBusy || !canPay || Boolean(quote?.alreadyApplied && !pendingVerification)}
                onClick={handleContinueAndPay}
                className="w-1/2 h-[46px] rounded-[10px] bg-[#0047BA] hover:bg-[#003896] text-white font-semibold text-[14px] transition shadow-xs active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isBusy ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>{isVerifying ? "Confirming payment..." : "Processing..."}</span>
                  </span>
                ) : (
                  <span>{payButtonLabel}</span>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}