
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { loadRazorpay } from "../../../../../utils/helper/loadRazorpay";
import {
  createInternshipProgramPaymentOrder,
  verifyInternshipProgramPayment,
} from "../../../../../services/student/internshipProgramPayment.service";

export default function EnrollmentModal({ isOpen, onClose, programData }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formattedPrice =
    programData?.price != null
      ? `₹${Number(programData.price).toLocaleString("en-IN")}`
      : "₹10,000";

  const programName = programData?.name || "Premium Internship Program";

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isOpen && !isSubmitting) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePayment = async () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      const sdkLoaded = await loadRazorpay();

      if (!sdkLoaded) {
        throw new Error(
          "Could not load the payment window. Check your internet connection and try again."
        );
      }

      // Backend determines the payment amount.
      const paymentResp = await createInternshipProgramPaymentOrder();
      const order = paymentResp?.data?.data;

      if (!paymentResp?.data?.success || !order?.id) {
        throw new Error(
          paymentResp?.data?.message ||
            "Could not start the payment. Please try again."
        );
      }

      const razorpayKey =
        order.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (!razorpayKey) {
        throw new Error(
          "Online payment is not configured. Please contact support."
        );
      }

      const razorpay = new window.Razorpay({
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency || "INR",
        name: "Hireshala",
        description: "Premium Internship Program Enrollment",
        order_id: order.id,
        theme: {
          color: "#0052CC",
        },

        modal: {
          ondismiss: () => {
            setIsSubmitting(false);
            toast("Payment cancelled. You have not been charged.");
          },
        },

        handler: async (razorpayResponse) => {
          try {
            const verifyResp =
              await verifyInternshipProgramPayment({
                razorpay_order_id:
                  razorpayResponse.razorpay_order_id,
                razorpay_payment_id:
                  razorpayResponse.razorpay_payment_id,
                razorpay_signature:
                  razorpayResponse.razorpay_signature,
              });

            if (!verifyResp?.data?.success) {
              throw new Error(
                verifyResp?.data?.message ||
                  "Payment verification failed."
              );
            }

            try {
              localStorage.setItem("internshipProgramEnrolled", "true");
              localStorage.setItem(
                "internshipEnrollment",
                JSON.stringify({
                  enrollmentId: `HS-INT-${new Date().getFullYear()}-0001`,
                  programName: "Premium Internship Program",
                  fee: programData?.price
                    ? `₹${Number(programData.price).toLocaleString("en-IN")} · Paid`
                    : "₹10,000 · Paid",
                  enrollmentDate: new Date().toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }),
                  deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  }),
                  shortDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }),
                  status: "Waiting List",
                  role: "Software Development Intern",
                  commitmentPeriod: "30 Days",
                  remainingDays: 26,
                  daysPassed: 4,
                  totalDays: 30,
                })
              );
            } catch {}

            toast.success(
              "Payment successful! Your internship enrollment is confirmed.",
              { duration: 5000 }
            );

            onClose();
            navigate(
              "/student/go-premium/internship-program/enrolled",
              { replace: true }
            );
          } catch (error) {
            console.error(
              "Internship program payment verification error:",
              error
            );

            toast.error(
              error?.response?.data?.message ||
                error?.message ||
                "Payment verification failed. If your account was charged, please contact support.",
              { duration: 6000 }
            );
          } finally {
            setIsSubmitting(false);
          }
        },
      });

      razorpay.on("payment.failed", (response) => {
        setIsSubmitting(false);

        toast.error(
          response?.error?.description ||
            "Razorpay payment failed. Please try again."
        );
      });

      razorpay.open();
    } catch (error) {
      console.error("Internship program payment error:", error);

      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "An error occurred while starting the payment."
      );

      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/65 backdrop-blur-sm"
      onClick={(event) => {
        if (
          event.target === event.currentTarget &&
          !isSubmitting
        ) {
          onClose();
        }
      }}
    >
      <div
        className="relative w-full max-w-[520px] bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 shadow-[0_25px_70px_rgba(0,18,60,0.25)] border border-slate-150/70"
        role="dialog"
        aria-modal="true"
        aria-labelledby="enrollment-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EEF4FF] border border-blue-100 text-[#0052CC] font-bold text-[11px] tracking-wider uppercase">
            INTERNSHIP PROGRAM
          </span>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#64748B] flex items-center justify-center disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <h2
          id="enrollment-title"
          className="font-black text-2xl sm:text-[28px] text-[#0F172A] tracking-[-0.025em] leading-tight mt-5"
        >
          Complete Your Enrollment
        </h2>

        <p className="mt-3 text-sm text-[#475569] leading-relaxed">
          Pay{" "}
          <strong className="font-extrabold text-[#0052CC]">
            {formattedPrice}
          </strong>{" "}
          to enroll in the {programName}.
        </p>

        <p className="mt-3 text-sm text-[#64748B] leading-relaxed">
          After successful payment, you'll be redirected to
          your internship application. Your available profile
          information will be filled automatically, and you
          can complete any missing details there.
        </p>

        <button
          type="button"
          onClick={handlePayment}
          disabled={isSubmitting}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] text-white font-bold px-5 py-3 rounded-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={19} />
              Processing...
            </>
          ) : (
            <>
              Proceed to Pay
              <ArrowRight size={17} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

