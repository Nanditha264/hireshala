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

import CareerGuidancePopup from "./CareerGuidancePopup";
import { useNavigate } from "react-router-dom";
import { createConsultationDetails } from "../../../../services/candidate/careerGuidanceApi";
import {
  createPaymentOrder,  verifyPayment,
} from "../../../../services/candidate/careerGuidanceApi";
import { loadRazorpay } from "../../../../utils/helper/loadRazorpay";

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

    const isLoaded = await loadRazorpay();
    if (!isLoaded) {
      toast.error("Could not load payment gateway. Please check your internet connection.");
      setIsProcessingPayment(false);
      return;
    }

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

      // Create Razorpay order
      const paymentResponse = await createPaymentOrder(
        consultationId,
        selectedPlan?.planId || selectedPlan?._id
      );

      if (!paymentResponse.success) {
        toast.error(paymentResponse?.message || "Payment initiation failed. Please try again.");
        setIsProcessingPayment(false);
        return;
      }

      const order = paymentResponse.data?.data;

      if (!order?.id) {
        toast.error("Failed to generate payment order. Please try again.");
        setIsProcessingPayment(false);
        return;
      }

      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID || order?.keyId || order?.key;

      if (!razorpayKey) {
        toast.error("Payment configuration missing. Please contact support.");
        setIsProcessingPayment(false);
        return;
      }

      // Open Razorpay
      const options = {
        key: razorpayKey,
        amount: order.amount,
        currency: order.currency,
        name: "Hireshala",
        description: "Career Guidance Consultation",
        order_id: order.id,

        prefill: {
          name: formData.fullName,
          email: formData.email,
          contact: formData.mobile,
        },

        handler: async (razorpayResponse) => {
          const verificationResponse = await verifyPayment({
            consultationId,
            razorpay_order_id: razorpayResponse.razorpay_order_id,
            razorpay_payment_id: razorpayResponse.razorpay_payment_id,
            razorpay_signature: razorpayResponse.razorpay_signature,
          });

          if (!verificationResponse.success) {
            toast.error(
              verificationResponse?.message ||
              "Payment verification failed. If amount was deducted, please contact support."
            );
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

          // Show confirmation popup
          setShowPopup(true);

          setTimeout(() => {
            setShowPopup(false);

            navigate("/student/career-support", {
              replace: true,
              state: {
                bookedAt: new Date().toISOString(),
                formData,
                consultationId,
                selectedPlan,
              },
            });
          }, 1500);
        },

        theme: {
          color: "#0055FF",
        },
      };

      if (!window.Razorpay) {
        toast.error("Payment gateway is initializing. Please try again.");
        setIsProcessingPayment(false);
        return;
      }

      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", (res) => {
        toast.error(res.error?.description || "Payment was cancelled or failed.");
        setIsProcessingPayment(false);
      });

      razorpay.open();
      setIsProcessingPayment(false);

    } catch (error) {
      toast.error(error?.response?.data?.message || error?.message || "Payment flow failed. Please try again.");
      setIsProcessingPayment(false);
    }
  };
  return (
    <>
      {/* ================= FORM CARD ================= */}

      <div className="rounded-[24px] border border-[#C7D0E0] bg-white p-5">

        {/* ================= HEADER ================= */}

        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E2E9FF] text-[#0048B5]">
            <ClipboardList size={23} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-[#172033]">
                Consultation Details
              </h2>
              {selectedPlan && (
                <span className="rounded-full bg-[#E2E9FF] px-2.5 py-0.5 text-xs font-semibold text-[#0048B5]">
                  {selectedPlan.name} • {selectedPlan.price}
                </span>
              )}
            </div>

            <p className="mt-1 text-xs text-[#667085]">
              Provide your profile coordinates and schedule your preferred
              timeline below.
            </p>
          </div>
        </div>

        {/* ================= NAME + MOBILE ================= */}

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">

          <InputField
            label="FULL NAME"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Harsh Kanojiya"
            icon={<UserRound size={17} />}
            error={errors.fullName}
          />

          <InputField
            label="MOBILE NUMBER"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="9876543210"
            icon={<Phone size={17} />}
            error={errors.mobile}
            type="tel"
          />

        </div>

        {/* ================= EMAIL ================= */}

        <div className="mt-4">
          <InputField
            label="EMAIL ADDRESS"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="harsh.kanojiya@example.com"
            icon={<Mail size={17} />}
            error={errors.email}
          />
        </div>

        {/* ================= GOALS ================= */}

        <div className="mt-4">

          <label
            htmlFor="goals"
            className="mb-2 block text-xs font-semibold tracking-wide text-[#526078]"
          >
            TELL US ABOUT YOUR GOALS & CHALLENGES
          </label>

          <div className="relative">

            <FileText
              size={18}
              className="absolute left-4 top-4 text-[#72798A]"
            />

            <textarea
              id="goals"
              name="goals"
              value={formData.goals}
              onChange={handleChange}
              maxLength={500}
              placeholder="I am a 2nd-year student looking for guidance on skills, projects, internships, and career planning."
              className={`
                min-h-[145px]
                w-full
                resize-none
                rounded-xl
                border
                ${
                  errors.goals
                    ? "border-red-500"
                    : "border-[#BCC6DA]"
                }
                bg-[#F4F5FF]
                py-4 pl-12 pr-4
                text-sm
                text-[#667085]
                outline-none
                focus:border-[#0055FF]
              `}
            />

            <span className="absolute bottom-3 right-4 text-[10px] text-[#667085]">
              {formData.goals.length} / 500
            </span>

          </div>

          {errors.goals && (
            <p className="mt-1.5 text-xs font-medium text-red-500">
              {errors.goals}
            </p>
          )}

        </div>

        {/* ================= PAYMENT ================= */}

        <button
          type="button"
          onClick={handlePayment}
          disabled={isProcessingPayment}
          className="
            mt-5
            flex w-full
            items-center justify-center
            gap-4
            rounded-xl
            bg-gradient-to-r
            from-[#0868ED]
            to-[#0036A7]
            px-6 py-4
            text-base font-medium
            text-white
            transition
            hover:opacity-90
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

      </div>

      {/* ================= POPUP ================= */}

      {showPopup && (
        <CareerGuidancePopup
          onClose={() => setShowPopup(false)}
        />
      )}
    </>
  );
};

/* =========================================================
   INPUT COMPONENT
========================================================= */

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