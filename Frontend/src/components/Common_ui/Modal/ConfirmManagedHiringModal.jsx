import { useState, useEffect } from "react";
import { X, Briefcase, Check, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { getCandidateProfile } from "../../../services/candidate/candidateServices";

/**
 * ConfirmManagedHiringModal
 * Dynamic Premium Opportunities application & payment confirmation popup modal.
 */
export default function ConfirmManagedHiringModal({
  isOpen,
  onClose,
  opportunity = null,
  userName = "",
  onConfirmSuccess,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dynamicUserName, setDynamicUserName] = useState(userName || "");

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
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
    "Software Developer";

  const applicantName = dynamicUserName || "Candidate";

  const isJobType =
    String(opportunity?.opportunityType || opportunity?.type || opportunity?.category || "")
      .toLowerCase()
      .includes("job") ||
    String(opportunity?.applicationType || "")
      .toLowerCase()
      .includes("job");

  const categoryText = isJobType ? "JOB APPLICATION" : "INTERNSHIP APPLICATION";
  const amount = opportunity?.price || opportunity?.amount || opportunity?.fee || 200;

  const benefitsList =
    Array.isArray(opportunity?.benefits) && opportunity.benefits.length > 0
      ? opportunity.benefits
      : [
          "100% Interview Support",
          "Interview Scheduling",
          "Selection / Rejection Updates",
          "Clear Communication",
          "Joining Support",
        ];

  const handleContinueAndPay = async () => {
    setIsSubmitting(true);
    try {
      // Simulate payment processing / application submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      toast.success("Application & Payment completed successfully!", {
        duration: 4000,
        style: {
          background: "#0066FF",
          color: "#fff",
          borderRadius: "14px",
          fontWeight: "bold",
          fontSize: "14px",
        },
      });

      if (onConfirmSuccess) {
        onConfirmSuccess(opportunity);
      }
      onClose();
    } catch (err) {
      toast.error("Payment failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Modal Container */}
      <div
        className="relative w-full max-w-[440px] bg-white rounded-[24px] shadow-2xl overflow-hidden transform transition-all animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Vibrant Blue Gradient */}
        <div className="relative bg-gradient-to-r from-[#0052D4] via-[#0066FF] to-[#1E90FF] p-6 text-white">
          {/* Top Row: Tag & Close Button */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-white/80 font-inter">
              Hireshala · Premium Opportunities
            </span>
            <button
              type="button"
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              aria-label="Close modal"
            >
              <X size={15} strokeWidth={2.5} />
            </button>
          </div>

          {/* Title & Subtitles */}
          <h3 className="text-xl sm:text-[22px] font-extrabold text-white mt-3 leading-tight">
            Confirm Your Application
          </h3>

          <div className="mt-2 space-y-0.5 text-xs sm:text-sm text-white/90">
            <p>
              You're applying for{" "}
              <strong className="font-extrabold text-white">{roleTitle}</strong>
            </p>
            <p>
              Applying as{" "}
              <strong className="font-extrabold text-white">{applicantName}</strong>
            </p>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5 bg-white">
          {/* Application Category */}
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              {categoryText}
            </span>

            {/* Target Role Card */}
            <div className="flex items-center gap-3.5 p-3.5 bg-[#F0F6FF] border border-[#E0EDFF] rounded-2xl">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0066FF] flex items-center justify-center shrink-0 shadow-xs">
                <Briefcase size={20} className="stroke-[2.2]" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                  {roleTitle}
                </h4>
                <p className="text-xs text-[#0066FF] font-semibold mt-0.5">
                  Premium Opportunities Application
                </p>
              </div>
            </div>
          </div>

          {/* Premium Opportunities Benefits */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-3">
              Premium Opportunities Benefits
            </h4>

            <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
              {benefitsList.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check size={11} strokeWidth={3} />
                  </div>
                  <span className="text-xs font-semibold text-slate-700 truncate">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Card */}
          <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-2xl">
            <div>
              <span className="text-sm font-bold text-slate-900 block">
                Premium Opportunities
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                One-time service charge
              </span>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-[#0066FF]">
                ₹{amount}
              </span>
            </div>
          </div>

          {/* Action Button */}
          <div>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleContinueAndPay}
              className="w-full h-12 bg-[#0066FF] hover:bg-[#0052D4] disabled:bg-blue-400 text-white font-bold text-sm sm:text-base rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 size={18} className="animate-spin text-white shrink-0" />
                  <span>Processing...</span>
                </span>
              ) : (
                <span>Continue & Pay ₹{amount} →</span>
              )}
            </button>

            {/* Footer Terms Note */}
            <p className="text-[11px] text-slate-400 text-center font-medium mt-3 leading-tight">
              Your application will be automatically submitted after successful payment.
            </p>
            <p className="text-[10px] text-slate-400 text-center font-medium mt-1">
              By continuing, you agree to Hireshala's Premium Opportunities service terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
