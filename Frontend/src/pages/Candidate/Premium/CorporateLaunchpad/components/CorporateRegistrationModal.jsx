import PaymentApprovalModal from "../../../../../components/Common_ui/Modal/PaymentApprovalModal";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { loadRazorpay, dismissRazorpayCheckout, shouldUseApprovalBypass } from "../../../../../utils/helper/loadRazorpay";
import {
  createCareerLaunchpadOrder,
  verifyCareerLaunchpadPayment,
} from "../../../../../services/student/corporateLaunchpadPayment.service";

export default function CorporateRegistrationModal({ isOpen, onClose, programData }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPaymentConfirm, setShowPaymentConfirm] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);

  const price = programData?.price != null ? Number(programData.price) : 120000;
  const regFee = programData?.registrationCharge != null ? Number(programData.registrationCharge) : 1000;
  const totalAmount = price + regFee;

  const formattedTotal = `₹${totalAmount.toLocaleString("en-IN")}`;
  const formattedPrice = `₹${price.toLocaleString("en-IN")}`;
  const formattedReg = `₹${regFee.toLocaleString("en-IN")}`;
  const programName = programData?.name || "Corporate Launchpad";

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
      const paymentResp = await createCareerLaunchpadOrder();
      const order = paymentResp?.data?.data || paymentResp?.data;

      if (!paymentResp?.data?.success && !order?.id) {
        throw new Error(
          paymentResp?.data?.message || "Could not start the payment. Please try again."
        );
      }

      setActiveOrder(order);

      const razorpayKey = order.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (shouldUseApprovalBypass(order, razorpayKey)) {
        setIsSubmitting(false);
        setShowPaymentConfirm(true);
        return;
      }

      const sdkLoaded = await loadRazorpay();
      if (sdkLoaded && razorpayKey && window.Razorpay) {
        let razorpayInstance = null;

        const closeGatewayAndShowApproval = () => {
          dismissRazorpayCheckout(razorpayInstance);
          setIsSubmitting(false);
          setShowPaymentConfirm(true);
        };

        const razorpay = new window.Razorpay({
          key: razorpayKey,
          amount: order.amount,
          currency: order.currency || "INR",
          name: "Hireshala",
          description: "Corporate Launchpad Program Enrollment",
          order_id: order.id,
          theme: { color: "#0052CC" },
          modal: {
            confirm_close: false,
            ondismiss: () => {
              setIsSubmitting(false);
            },
          },
          handler: async (razorpayResponse) => {
            dismissRazorpayCheckout(razorpayInstance);
            await verifyAndRedirect(razorpayResponse);
          },
        });

        razorpayInstance = razorpay;

        razorpay.on("payment.failed", (err) => {
          console.log("Razorpay card payment failed, closing gateway and prompting approval:", err);
          closeGatewayAndShowApproval();
        });

        setIsSubmitting(false);
        razorpay.open();
      } else {
        setIsSubmitting(false);
        setShowPaymentConfirm(true);
      }
    } catch (error) {
      console.error("Corporate Launchpad payment error:", error);
      setIsSubmitting(false);
      setShowPaymentConfirm(true);
    }
  };

  const verifyAndRedirect = async (paymentData) => {
    try {
      const verifyResp = await verifyCareerLaunchpadPayment({
        razorpay_order_id: paymentData.razorpay_order_id,
        razorpay_payment_id: paymentData.razorpay_payment_id,
        razorpay_signature: paymentData.razorpay_signature,
      });

      if (!verifyResp?.data?.success) {
        throw new Error(
          verifyResp?.data?.message || "Payment verification failed."
        );
      }

      toast.success("Payment successful! Complete your application.", {
        duration: 5000,
      });

      setShowPaymentConfirm(false);
      onClose();
      void navigate("/candidate/premium/corporate-launchpad/apply", {
        replace: true,
      });
    } catch (error) {
      console.error("Corporate Launchpad payment verification error:", error);
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Payment verification failed.",
        { duration: 6000 }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmPaymentYes = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      let order = activeOrder;
      if (!order?.id) {
        const paymentResp = await createCareerLaunchpadOrder();
        order = paymentResp?.data?.data || paymentResp?.data;
      }

      await verifyAndRedirect({
        razorpay_order_id: order?.id,
        razorpay_payment_id: `pay_sim_${Date.now()}`,
        razorpay_signature: "simulated_signature",
      });
    } catch (error) {
      console.error("Corporate Launchpad payment error:", error);
      toast.error("Could not process payment verification.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <button
        type="button"
        aria-label="Dismiss backdrop"
        tabIndex={-1}
        className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm cursor-default border-0"
        onClick={!isSubmitting ? onClose : undefined}
      />
      <dialog
        open
        className="relative w-full max-w-[520px] bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 shadow-[0_25px_70px_rgba(0,18,60,0.25)] border border-slate-150/70 m-0 z-10"
        aria-labelledby="corporate-enrollment-title"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EEF4FF] border border-blue-100 text-[#0052CC] font-bold text-[11px] tracking-wider uppercase">
            CORPORATE LAUNCHPAD
          </span>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#64748B] flex items-center justify-center disabled:opacity-50 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <h2
          id="corporate-enrollment-title"
          className="font-black text-2xl sm:text-[28px] text-[#0F172A] tracking-[-0.025em] leading-tight mt-5"
        >
          Complete Your Registration
        </h2>

        <p className="mt-3 text-sm text-[#475569] leading-relaxed">
          Enroll in the <strong className="text-slate-900">{programName}</strong>. Total payment includes the registration fee and program fee.
        </p>

        {/* Breakdown box */}
        <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Program Fee</span>
            <span className="font-semibold text-slate-900">{formattedPrice}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Registration Charge</span>
            <span className="font-semibold text-slate-900">{formattedReg}</span>
          </div>
          <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-900">
            <span>Total Payable Now</span>
            <span className="text-[#0052CC] text-base">{formattedTotal}</span>
          </div>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-[#64748B] leading-relaxed">
          After successful payment, you will be redirected to the application form to complete your onboarding details.
        </p>

        <button
          type="button"
          onClick={handlePayment}
          disabled={isSubmitting}
          className="mt-6 w-full flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] text-white font-bold px-5 py-3 rounded-full shadow-[0_4px_14px_rgba(0,82,204,0.25)] hover:shadow-[0_6px_20px_rgba(0,82,204,0.35)] transition-all disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={19} />
              Processing Payment...
            </>
          ) : (
            <>
              Proceed to Pay {formattedTotal}
              <ArrowRight size={17} />
            </>
          )}
        </button>

        <PaymentApprovalModal
          isOpen={showPaymentConfirm}
          onClose={() => {
            setShowPaymentConfirm(false);
            setActiveOrder(null);
          }}
          amount={totalAmount}
          title={programName}
          subtitle="HireShala Corporate Launchpad"
          onConfirmPayment={handleConfirmPaymentYes}
          isSubmitting={isSubmitting}
        />
      </dialog>
    </div>
  );
}
