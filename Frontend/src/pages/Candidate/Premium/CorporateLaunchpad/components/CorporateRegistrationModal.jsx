import React, { useState, useEffect } from "react";
import { X, ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import Select from "../../../../../components/Common_ui/Select/Select";

const EDUCATION_OPTIONS = [
  "B.Tech / B.E.",
  "BCA / MCA",
  "B.Sc / M.Sc",
  "B.Com / M.Com",
  "BBA / MBA",
  "Diploma",
  "Other Degree",
];

const DOMAIN_OPTIONS = [
  "Full Stack Development",
  "Frontend Development",
  "Backend Development",
  "Data Analytics & AI",
  "Digital Marketing",
  "UI/UX Design",
  "Quality Assurance / Testing",
  "Other",
];

export default function CorporateRegistrationModal({ isOpen, onClose, programData }) {
  const totalAmount = programData?.price ?? 120000;
  const registrationCharge = programData?.registrationCharge ?? 1000;

  const formattedTotal = `₹${Number(totalAmount).toLocaleString("en-IN")}`;
  const formattedReg = `₹${Number(registrationCharge).toLocaleString("en-IN")}`;

  const termsOptions = [
    {
      label: `I understand the ${formattedReg} registration fee is part of the ${formattedTotal} total program fee.`,
      value: "confirmed",
    },
  ];

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    education: "",
    preferredDomain: "",
    termsConfirmed: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      let savedEmail = "";
      let savedName = "";
      try {
        const userStr = localStorage.getItem("user");
        if (userStr) {
          const user = JSON.parse(userStr);
          savedEmail = user.email || "";
          savedName = user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim();
        }
        if (!savedEmail) {
          const signupInfo = localStorage.getItem("candidate-signup-info");
          if (signupInfo) {
            const parsed = JSON.parse(signupInfo);
            savedEmail = parsed.email || "";
            if (!savedName) {
              savedName = `${parsed.firstName || ""} ${parsed.lastName || ""}`.trim();
            }
          }
        }
        if (!savedName) {
          const first = localStorage.getItem("candidate-firstName") || "";
          const last = localStorage.getItem("candidate-lastName") || "";
          savedName = `${first} ${last}`.trim();
        }
      } catch (e) {
        console.error("Error reading saved user info:", e);
      }

      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || savedName,
        email: prev.email || savedEmail,
      }));
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    } else {
      const digits = formData.mobileNumber.replace(/\D/g, "");
      if (digits.length !== 10 && !(digits.length === 12 && digits.startsWith("91"))) {
        newErrors.mobileNumber = "Please enter a valid 10-digit mobile number";
      }
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.education) newErrors.education = "Please select your education";
    if (!formData.preferredDomain)
      newErrors.preferredDomain = "Please select your preferred domain";
    if (!formData.termsConfirmed)
      newErrors.termsConfirmed = "Please confirm the payment and program terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const email =
        formData.email.trim() ||
        "guest";
      const userDraftKey = `corporateLaunchpad_draft_${email.toLowerCase().trim()}`;

      const existingDraft = localStorage.getItem(userDraftKey);
      let draftObj = {};
      if (existingDraft) {
        try {
          draftObj = JSON.parse(existingDraft);
        } catch {
          draftObj = {};
        }
      }

      const updatedDraft = {
        ...draftObj,
        careerDomain: formData.preferredDomain,
        fullName: formData.fullName,
        mobileNumber: formData.mobileNumber,
        email: formData.email,
        education: formData.education,
        termsAccepted: true,
      };

      localStorage.setItem(userDraftKey, JSON.stringify(updatedDraft));
      toast.success("Registration details submitted successfully! Our team will contact you shortly.");
      onClose();
    } catch (err) {
      console.error("Error submitting registration:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[560px] bg-white rounded-3xl shadow-2xl border border-slate-100 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-7 pb-4 sm:pb-5 flex items-start justify-between gap-4 border-b border-slate-100 rounded-t-3xl bg-white">
          <div>
            <h2 className="font-bold text-2xl sm:text-[26px] text-slate-900 tracking-tight leading-tight">
              Corporate Launchpad Registration
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
              Share your details to begin your registration.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl border border-slate-200/80 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 pt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-900 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={`w-full h-11 px-3.5 text-xs sm:text-sm rounded-xl border ${errors.fullName ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
                  } bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors`}
              />
              {errors.fullName && (
                <p className="mt-1 text-[11px] text-red-500 font-medium">{errors.fullName}</p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs sm:text-[13px] font-bold text-slate-900 mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter mobile number"
                className={`w-full h-11 px-3.5 text-xs sm:text-sm rounded-xl border ${errors.mobileNumber ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
                  } bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors`}
              />
              {errors.mobileNumber && (
                <p className="mt-1 text-[11px] text-red-500 font-medium">{errors.mobileNumber}</p>
              )}
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-900 mb-1.5">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`w-full h-11 px-3.5 text-xs sm:text-sm rounded-xl border ${errors.email ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
                } bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors`}
            />
            {errors.email && (
              <p className="mt-1 text-[11px] text-red-500 font-medium">{errors.email}</p>
            )}
          </div>

          {/* Education & Preferred Domain */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-20">
            <Select
              label="Education"
              required
              value={formData.education}
              onChange={(val) => {
                setFormData((prev) => ({ ...prev, education: val }));
                if (errors.education) setErrors((prev) => ({ ...prev, education: "" }));
              }}
              options={EDUCATION_OPTIONS}
              placeholder="Select education"
              error={errors.education}
            />

            <Select
              label="Preferred Domain"
              required
              value={formData.preferredDomain}
              onChange={(val) => {
                setFormData((prev) => ({ ...prev, preferredDomain: val }));
                if (errors.preferredDomain) setErrors((prev) => ({ ...prev, preferredDomain: "" }));
              }}
              options={DOMAIN_OPTIONS}
              placeholder="Select domain"
              error={errors.preferredDomain}
            />
          </div>

          {/* Payment and program terms */}
          <div className="relative ">
            <Select
              label="Payment and program terms"
              required
              value={formData.termsConfirmed}
              onChange={(val) => {
                setFormData((prev) => ({ ...prev, termsConfirmed: val }));
                if (errors.termsConfirmed) setErrors((prev) => ({ ...prev, termsConfirmed: "" }));
              }}
              options={termsOptions}
              placeholder="Please confirm"
              error={errors.termsConfirmed}
              dropdownPosition="top"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="h-11 px-6 rounded-xl border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="h-11 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-[0_4px_15px_rgba(37,99,235,0.25)] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin stroke-[2.5]" />
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <span>Continue Registration</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
