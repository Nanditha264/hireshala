import PaymentApprovalModal from "../../../../../components/Common_ui/Modal/PaymentApprovalModal";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { loadRazorpay, dismissRazorpayCheckout, shouldUseApprovalBypass } from "../../../../../utils/helper/loadRazorpay";
import {
  createInternshipProgramPaymentOrder,
  verifyInternshipProgramPayment,
} from "../../../../../services/student/internshipProgramPayment.service";

const getFullName = (user) => {
  if (!user) return "";
  if (user.fullName) return user.fullName;
  if (user.name) return user.name;
  return [user.firstName, user.lastName].filter(Boolean).join(" ");
};

const readJson = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
};

const readCandidateProfile = () => {
  const user = readJson("user");
  const signup = readJson("candidate-signup-info");
  const personal = readJson("candidate_personal_info")?.data;

  return {
    fullName: getFullName(user) || getFullName(signup) || getFullName(personal),
    email: user?.email || signup?.email || personal?.email || "",
  };
};

const CANDIDATE_TYPES = ["Student", "Fresher"];

const INTERNSHIP_PROFILES = {
  "HR & Talent Acquisition": {
    pills: ["8 Weeks", "Hybrid / On-site", "Bhopal, Indore, Delhi NCR & Bengaluru"],
    overview:
      "Offered in Hybrid and On-site modes across Bhopal, Indore, Delhi NCR, and Bengaluru, this 8-week people operations track immerses you in live candidate sourcing, ATS screening, interview coordination, and partner onboarding workflows.",
    eligibility: "BBA, MBA, B.Com, BA or Any Graduate (Students & Freshers)",
  },
  "Full-Stack Web Development": {
    pills: ["8 Weeks / 3 Months", "Remote / Hybrid", "Pan India"],
    overview:
      "Available in Remote and Hybrid modes across Pan India, Bengaluru, Pune, and Hyderabad, this structured engineering cohort guides you through building production web apps with modern frontends, REST APIs, databases, and cloud deployments.",
    eligibility: "B.Tech / B.E. (CSE/IT/ECE), BCA, MCA, B.Sc IT (Students & Freshers)",
  },
  "Data Analytics & Business Intelligence": {
    pills: ["8 Weeks", "Remote", "Pan India"],
    overview:
      "Delivered fully Remote across Pan India with live mentor check-ins, this 8-week analytical track trains you to clean real business datasets with SQL and Python and deliver executive Power BI and Tableau dashboards.",
    eligibility: "B.Tech, BCA, MCA, B.Sc, B.Com, BBA or MBA (Students & Freshers)",
  },
  "Digital Marketing & Growth": {
    pills: ["8 Weeks", "Remote / Hybrid", "Pan India & Metro Hubs"],
    overview:
      "Conducted in Remote and Hybrid modes across Pan India, Mumbai, Delhi NCR, and Indore, this 8-week growth marketing track lets you execute live SEO audits, paid acquisition campaigns, and conversion analytics for partner startups.",
    eligibility: "BBA, MBA, B.Com, Mass Comm or Any Undergraduate / Fresher",
  },
  "UI/UX & Product Design": {
    pills: ["8 Weeks", "Remote", "Pan India"],
    overview:
      "Run in Remote mode across Pan India, this 8-week product design studio walks you through user research, wireframing, Figma design systems, usability testing, and developer-ready interactive prototypes.",
    eligibility: "B.Des, B.Tech, BCA, B.Sc or Any Design-Focused Student / Fresher",
  },
};

const PROFILE_NAMES = Object.keys(INTERNSHIP_PROFILES);

export default function EnrollmentModal({ isOpen, onClose, programData }) {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPaymentConfirm, setShowPaymentConfirm] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);

  const [form, setForm] = useState({
  fullName: "",
  mobile: "",
  email: "",
  candidateType: "",
  profile: "",
  agreed: false,
});

const handleChange = (e) => {
  const { name, value, type, checked } = e.target;
  setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
};

useEffect(() => {
  if (!isOpen) return;

  const profile = readCandidateProfile();
  setForm((prev) => ({
    ...prev,
    fullName: prev.fullName || profile.fullName,
    email: prev.email || profile.email,
  }));
}, [isOpen]);

const selectionTimeline = programData?.selectionTimeline || 30;
const selectedProfile = INTERNSHIP_PROFILES[form.profile];

  const formattedPrice =
    programData?.price != null
      ? `₹${Number(programData.price).toLocaleString("en-IN")}`
      : "—";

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
      const paymentResp = await createInternshipProgramPaymentOrder();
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
          description: "Premium Internship Program Enrollment",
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
      console.error("Internship program payment error:", error);
      setIsSubmitting(false);
      setShowPaymentConfirm(true);
    }
  };

  const verifyAndRedirect = async (paymentData) => {
    try {
      const verifyResp = await verifyInternshipProgramPayment({
        razorpay_order_id: paymentData.razorpay_order_id,
        razorpay_payment_id: paymentData.razorpay_payment_id,
        razorpay_signature: paymentData.razorpay_signature,
      });

      if (!verifyResp?.data?.success) {
        throw new Error(
          verifyResp?.data?.message || "Payment verification failed."
        );
      }

      toast.success(
        "Payment successful! Complete your internship application.",
        { duration: 5000 }
      );

      setShowPaymentConfirm(false);
      onClose();
      void navigate("/candidate/premium/internship-program/apply", {
        replace: true,
      });
    } catch (error) {
      console.error("Internship program payment verification error:", error);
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
        const paymentResp = await createInternshipProgramPaymentOrder();
        order = paymentResp?.data?.data || paymentResp?.data;
      }

      await verifyAndRedirect({
        razorpay_order_id: order?.id,
        razorpay_payment_id: `pay_sim_${Date.now()}`,
        razorpay_signature: "simulated_signature",
      });
    } catch (error) {
      console.error("Internship program payment error:", error);
      toast.error("Could not process payment.");
      setIsSubmitting(false);
    }
  };

  return (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
  >
    <button
      type="button"
      aria-label="Close enrollment modal"
      onClick={onClose}
      disabled={isSubmitting}
      className="absolute inset-0 h-full w-full border-0 bg-slate-950/65 p-0 backdrop-blur-sm disabled:cursor-not-allowed"
    />
    <dialog
      open
      className="relative z-10 m-0 w-full max-w-3xl max-h-[92vh] overflow-y-auto border-0 bg-white p-0 rounded-[24px] sm:rounded-[28px] shadow-[0_25px_70px_rgba(0,18,60,0.25)]"
      aria-labelledby="enrollment-title"
    >
      {/* Header */}
      <div className="relative bg-[#0A3A8F] text-white px-5 sm:px-8 py-5 sm:py-6">
        <h2 id="enrollment-title" className="font-bold text-xl sm:text-2xl pr-24">
          Internship Program Enrollment
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-blue-100 pr-24">
          {formattedPrice} One-Time Program Service Charge — Guaranteed 8-week
          structured internship
        </p>
        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="absolute top-4 right-4 sm:top-5 sm:right-6 rounded-full bg-white/15 hover:bg-white/25 px-4 py-1.5 text-sm font-semibold disabled:opacity-50 cursor-pointer"
        >
          Close
        </button>
      </div>

      {/* Charge strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#EEF4FF] px-5 sm:px-8 py-3 text-xs sm:text-sm">
        <span className="font-bold text-[#0052CC]">
          Program Service Charge: {formattedPrice} (One-Time)
        </span>
        <span className="text-slate-600">
          100% refundable if not selected within {selectionTimeline} days*
        </span>
      </div>

      {/* Form */}
      <div className="px-5 sm:px-8 py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-[#0052CC] focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label htmlFor="mobile" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Mobile No <span className="text-red-500">*</span>
          </label>
          <div className="flex h-12 rounded-xl border border-slate-200 overflow-hidden focus-within:border-[#0052CC] focus-within:ring-2 focus-within:ring-blue-100">
            <span className="flex items-center px-4 bg-slate-50 text-sm font-semibold border-r border-slate-200">
              +91
            </span>
            <input
              id="mobile"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile number"
              className="flex-1 min-w-0 px-4 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Email ID <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-[#0052CC] focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label htmlFor="candidateType" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Candidate Type <span className="text-red-500">*</span>
          </label>
          <select
            id="candidateType"
            name="candidateType"
            value={form.candidateType}
            onChange={handleChange}
            className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-[#0052CC] bg-white"
          >
            <option value="">Select candidate type</option>
            {/* paste the <option> list from your HTML file here */}
            {CANDIDATE_TYPES.map((type) => (
  <option key={type} value={type}>
    {type}
  </option>
))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="profile" className="block text-sm font-semibold text-slate-800 mb-1.5">
            Profile <span className="text-red-500">*</span>
          </label>
          <select
            id="profile"
            name="profile"
            value={form.profile}
            onChange={handleChange}
            className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-[#0052CC] bg-white"
          >
            <option value="">Choose an internship profile to view track details</option>
            {/* paste the <option> list from your HTML file here */}
            {PROFILE_NAMES.map((name) => (
  <option key={name} value={name}>
    {name}
  </option>
))}
          </select>
        </div>

        {selectedProfile && (
  <div className="sm:col-span-2 bg-[#F8FAFC] border border-slate-200 border-l-[3px] border-l-[#0B2E7A] rounded-r-2xl rounded-l-md px-4 sm:px-5 py-4 space-y-2.5">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h3 className="text-sm font-extrabold text-slate-900 tracking-tight">
        {form.profile}
      </h3>
      <div className="flex flex-wrap items-center gap-1.5">
        {selectedProfile.pills.map((tag, index) => (
          <span
            key={tag}
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-tight ${
              index === 0
                ? "bg-[#0B2E7A] text-white"
                : "bg-blue-100/80 text-[#0B2E7A] border border-blue-200/80"
            }`}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>

    <p className="text-[13px] text-slate-600 leading-relaxed">
      {selectedProfile.overview}
    </p>

    <p className="text-xs text-slate-500 border-t border-slate-200 pt-2.5">
      <span className="font-semibold text-slate-700">Eligible:</span>{" "}
      {selectedProfile.eligibility}
    </p>
  </div>
)}

        <label className="sm:col-span-2 flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            name="agreed"
            checked={form.agreed}
            onChange={handleChange}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <span>
            I agree to the Internship Program{" "}
            <b className="text-slate-900">Terms &amp; Conditions</b> and understand
            that the <b className="text-slate-900">{formattedPrice}</b> one-time
            program service charge includes the {selectionTimeline}-Day Selection
            Guarantee.
          </span>
        </label>
      </div>

      {/* Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100 px-5 sm:px-8 py-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {formattedPrice} one-time program service charge
          </p>
          <p className="text-2xl font-extrabold text-slate-900">{formattedPrice}</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="h-12 px-6 rounded-xl border border-slate-200 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handlePayment}
            disabled={isSubmitting}
            className="h-12 flex-1 sm:flex-none px-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052CC] hover:bg-[#0041a8] text-white text-sm font-bold disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Processing...
              </>
            ) : (
              <>
                Proceed to Pay {formattedPrice}
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>

      <PaymentApprovalModal
        isOpen={showPaymentConfirm}
        onClose={() => {
          setShowPaymentConfirm(false);
          setActiveOrder(null);
        }}
        formattedAmount={formattedPrice}
        title={programName}
        subtitle="HireShala Internship Program"
        onConfirmPayment={handleConfirmPaymentYes}
        isSubmitting={isSubmitting}
      />
    </dialog>
  </div>
);
}

