import PaymentApprovalModal from "../../../../components/Common_ui/Modal/PaymentApprovalModal";
import { useState } from "react";
import {
  ClipboardList,
  UserRound,
  Phone,
  Mail,
  FileText,
  ArrowRight,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import { loadRazorpay, dismissRazorpayCheckout } from "../../../../utils/helper/loadRazorpay";

import CareerGuidancePopup from "./CareerGuidancePopup";
import { useNavigate } from "react-router-dom";
import { createConsultationDetails } from "../../../../services/candidate/careerGuidanceApi";
import {
  createPaymentOrder,  verifyPayment,
} from "../../../../services/candidate/careerGuidanceApi";

// Only these domain endings are accepted. Any provider is fine
// (gmail, yahoo, a company domain) as long as it ends in one of these.
// A Set rather than an array — .has() is a direct lookup instead of a scan.
const ALLOWED_TLDS = new Set(["com", "in"]);

const ConsultationForm = ({ candidateId, selectedPlan, onSuccess }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    goals: "",
  });

  const [errors, setErrors] = useState({});
  const [showPopup, setShowPopup] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [showPaymentConfirm, setShowPaymentConfirm] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);
  const [activeConsultationId, setActiveConsultationId] = useState(null);

  const navigate = useNavigate();

  // ================= CHANGE HANDLER =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    let newValue = value;

    // Full name -> only letters and spaces
    if (name === "fullName") {
      newValue = value.replace(/[^a-zA-Z\s]/g, "");
    }

    // Mobile -> only numbers, must start with 6-9, maximum 10 digits
    if (name === "mobile") {
      newValue = value.replace(/\D/g, "").slice(0, 10);

      // reject a first digit that isn't 6, 7, 8 or 9
      if (newValue && !/^[6-9]/.test(newValue)) {
        newValue = "";
      }
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Clear field error when user starts fixing it
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ================= VALIDATION =================

  const validateForm = () => {
    const newErrors = {};

    // Full name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Please enter a valid name.";
    }

    // Mobile
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile =
        "Enter a valid 10-digit mobile number starting with 6-9.";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
        formData.email.trim()
      )
    ) {
      newErrors.email = "Enter a valid email address.";
    } else {
      // Everything after the last dot — "com" in mail.yahoo.com, "in" in company.in
      const tld = formData.email.trim().split("@")[1]?.toLowerCase().split(".").pop();
      if (!ALLOWED_TLDS.has(tld)) {
        newErrors.email = "Email must end in .com or .in";
      }
    }

    // Goals
    if (!formData.goals.trim()) {
      newErrors.goals = "Please tell us about your goals.";
    } else if (formData.goals.trim().length < 10) {
      newErrors.goals = "Please provide a little more detail.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ================= PAYMENT =================

  const handlePayment = async () => {
    const isValid = validateForm();
    if (!isValid) {
      toast.error("Please fill in all required fields correctly.");
      return;
    }

    setIsProcessingPayment(true);

    const resolvedCandidateId =
      candidateId ||
      (() => {
        try {
          const u = JSON.parse(localStorage.getItem("user") || "{}");
          return u?._id || u?.id || u?.candidateId;
        } catch {
          return null;
        }
      })();

    try {
      const response = await createConsultationDetails({
        candidateId: resolvedCandidateId,
        fullName: formData.fullName,
        mobileNumber: formData.mobile,
        emailAddress: formData.email,
        goalsAndChallenges: formData.goals,
      });

      if (!response.success) {
        toast.error(response?.message || "Failed to submit consultation details.");
        setIsProcessingPayment(false);
        return;
      }

      const consultationId = response.data?.data?._id;
      if (!consultationId) {
        toast.error("Could not generate consultation request. Please try again.");
        setIsProcessingPayment(false);
        return;
      }

      setActiveConsultationId(consultationId);

      const paymentResponse = await createPaymentOrder(
        consultationId,
        selectedPlan?.planId || selectedPlan?._id
      );

      if (!paymentResponse.success) {
        toast.error(paymentResponse?.message || "Payment initiation failed. Please try again.");
        setIsProcessingPayment(false);
        return;
      }

      const order = paymentResponse.data?.data || paymentResponse.data;
      if (!order?.id) {
        toast.error("Failed to generate payment order. Please try again.");
        setIsProcessingPayment(false);
        return;
      }

      setActiveOrder(order);

      const sdkLoaded = await loadRazorpay();
      const razorpayKey = order.keyId || import.meta.env.VITE_RAZORPAY_KEY_ID;

      if (sdkLoaded && razorpayKey && !String(order.id).startsWith("order_sim_") && window.Razorpay) {
        let razorpayInstance = null;

        const closeGatewayAndShowApproval = () => {
          dismissRazorpayCheckout(razorpayInstance);
          setIsProcessingPayment(false);
          setShowPaymentConfirm(true);
        };

        const options = {
          key: razorpayKey,
          amount: order.amount,
          currency: order.currency || "INR",
          name: "Hireshala",
          description: `1-on-1 Consultation - ${selectedPlan?.title || selectedPlan?.name || "Career Plan"}`,
          order_id: order.id,
          theme: { color: "#0868ED" },
          prefill: {
            name: formData.fullName || "",
            email: formData.email || "",
            contact: formData.mobileNumber || "",
          },
          modal: {
            confirm_close: false,
            ondismiss: () => {
              closeGatewayAndShowApproval();
            },
          },
          handler: async (response) => {
            dismissRazorpayCheckout(razorpayInstance);
            await completeVerification(response);
          },
        };

        const razorpay = new window.Razorpay(options);
        razorpayInstance = razorpay;

        razorpay.on("payment.failed", (err) => {
          console.log("Razorpay card payment failed, closing gateway and prompting approval:", err);
          closeGatewayAndShowApproval();
        });

        setIsProcessingPayment(false);
        razorpay.open();
      } else {
        setIsProcessingPayment(false);
        setShowPaymentConfirm(true);
      }
    } catch (err) {
      console.error("Consultation payment error:", err);
      setIsProcessingPayment(false);
      setShowPaymentConfirm(true);
    }
  };

  const completeVerification = async (verifyPayload) => {
    const verificationResponse = await verifyPayment(verifyPayload);

    if (!verificationResponse.success) {
      toast.error(
        verificationResponse?.message ||
          "Payment verification failed. If amount was deducted, please contact support."
      );
      setIsProcessingPayment(false);
      return;
    }

    toast.success("Payment verified! Welcome to Career Support.");
    localStorage.setItem("careerSupportEnrolled", "true");
    if (selectedPlan) {
      localStorage.setItem("careerSupportPlan", JSON.stringify(selectedPlan));
    }

    if (typeof onSuccess === "function") {
      onSuccess();
    }

    setShowPaymentConfirm(false);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
      void navigate("/student/career-support", {
        replace: true,
        state: {
          bookedAt: new Date().toISOString(),
          formData,
          consultationId: verifyPayload.consultationId,
          selectedPlan,
        },
      });
    }, 1500);
  };

  const handleConfirmPaymentYes = async () => {
    setIsProcessingPayment(true);
    try {
      await completeVerification({
        consultationId: activeConsultationId,
        razorpay_order_id: activeOrder?.id,
        razorpay_payment_id: `pay_sim_${Date.now()}`,
        razorpay_signature: "simulated_signature",
      });
    } catch (err) {
      console.error("Consultation payment confirmation error:", err);
      toast.error("An error occurred during verification.");
      setIsProcessingPayment(false);
    }
  };

  return (
    <>
      <div className="w-full rounded-2xl bg-white p-6 shadow-md sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#0055FF]">
            <ClipboardList size={22} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#1E293B]">
              Consultation Registration
            </h2>
            <p className="text-xs text-[#64748B]">
              Fill in your details below to schedule your session
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <InputField
            label="Full Name *"
            icon={<UserRound size={18} />}
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            error={errors.fullName}
          />

          <InputField
            label="Mobile Number *"
            icon={<Phone size={18} />}
            name="mobile"
            type="tel"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="9876543210"
            error={errors.mobile}
          />

          <InputField
            label="Email Address *"
            icon={<Mail size={18} />}
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            error={errors.email}
          />

          <div>
            <label
              htmlFor="goals"
              className="mb-2 block text-xs font-semibold tracking-wide text-[#526078]"
            >
              Goals & Challenges *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-4 text-[#72798A]">
                <FileText size={18} />
              </span>
              <textarea
                id="goals"
                name="goals"
                rows={3}
                value={formData.goals}
                onChange={handleChange}
                placeholder="Share what you hope to achieve or any challenges you face..."
                className={`
                  w-full rounded-xl border
                  ${errors.goals ? "border-red-500" : "border-[#BCC6DA]"}
                  bg-[#F4F5FF] py-3.5 pl-12 pr-4 text-sm outline-none focus:border-[#0055FF]
                `}
              />
            </div>
            {errors.goals && (
              <p className="mt-1.5 text-xs font-medium text-red-500">
                {errors.goals}
              </p>
            )}
          </div>
        </div>

        {/* ================= PAYMENT & CONFIRMATION ================= */}
        <button
          type="button"
          onClick={handlePayment}
          disabled={isProcessingPayment}
          className="
            mt-5 flex w-full items-center justify-center gap-4 rounded-xl
            bg-gradient-to-r from-[#0868ED] to-[#0036A7] px-6 py-4 text-base
            font-medium text-white transition hover:opacity-90
            disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer
          "
        >
          {isProcessingPayment ? (
            <>
              <Loader2 size={21} className="animate-spin text-white shrink-0" />
              <span>Processing Payment...</span>
            </>
          ) : (
            <>
              <span>Proceed to Payment</span>
              <ArrowRight size={21} className="shrink-0" />
            </>
          )}
        </button>

        <PaymentApprovalModal
          isOpen={showPaymentConfirm}
          onClose={() => setShowPaymentConfirm(false)}
          amount={selectedPlan?.price || 499}
          formattedAmount={selectedPlan?.price ? `₹${selectedPlan.price}` : "₹499"}
          title="1-on-1 Career Consultation"
          subtitle={selectedPlan?.title || selectedPlan?.name || "Career Support Plan"}
          candidateName={formData.fullName}
          onConfirmPayment={handleConfirmPaymentYes}
          isSubmitting={isProcessingPayment}
        />
      </div>

      {showPopup && (
        <CareerGuidancePopup onClose={() => setShowPopup(false)} />
      )}
    </>
  );
};

const InputField = ({
  label,
  icon,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}) => {
  return (
    <div>

      {/* name is unique per field, so it doubles as the input's id */}
      <label
        htmlFor={name}
        className="mb-2 block text-xs font-semibold tracking-wide text-[#526078]"
      >
        {label}
      </label>

      <div className="relative">

        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#72798A]">
          {icon}
        </span>

        <input
          id={name}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full
            rounded-xl
            border
            ${
              error
                ? "border-red-500"
                : "border-[#BCC6DA]"
            }
            bg-[#F4F5FF]
            py-3.5
            pl-12
            pr-4
            text-sm
            outline-none
            focus:border-[#0055FF]
          `}
        />

      </div>

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}

    </div>
  );
};

export default ConsultationForm;