import React, { useState, useEffect } from "react";
import { X, ArrowRight, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { submitNeedHelp } from "../../../../../services/candidate/candidate-needhelp";
import Select from "../../../../../components/Common_ui/Select/Select";

const TOPIC_OPTIONS = [
  "₹1,000 registration fee",
  "Total program fee and payment schedule",
  "60-day deployment commitment",
  "Refund policy",
  "Eligibility and preferred domain",
  "Program details",
  "Other question",
];

export default function CorporateHelpModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    topic: "",
    question: "",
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
    } else if (!/^\d{10}$/.test(formData.mobileNumber.replace(/\D/g, ""))) {
      newErrors.mobileNumber = "Please enter a valid 10-digit mobile number";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.topic) newErrors.topic = "Please select a topic";
    if (!formData.question.trim())
      newErrors.question = "Please enter your question";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const payload = {
        name: formData.fullName.trim(),
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.mobileNumber.trim(),
        mobileNumber: formData.mobileNumber.trim(),
        program: "Corporate Launchpad",
        topic: formData.topic,
        subject: formData.topic,
        question: formData.question.trim(),
        message: formData.question.trim(),
      };

      const res = await submitNeedHelp(payload);

      if (res && res.success !== false) {
        toast.success(
          "Your enquiry has been submitted! Our team will contact you shortly."
        );
        onClose();
        setFormData({
          fullName: "",
          mobileNumber: "",
          email: "",
          topic: "",
          question: "",
        });
      } else {
        toast.error(res?.message || "Failed to submit enquiry. Please try again.");
      }
    } catch (err) {
      console.error("Enquiry submission error:", err);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div
        className="relative w-full max-w-[560px] bg-white rounded-3xl shadow-2xl border border-slate-100 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 sm:p-7 pb-4 sm:pb-5 flex items-start justify-between gap-4 border-b border-slate-100 rounded-t-3xl bg-white">
          <div>
            <h2 className="font-hanken font-bold text-2xl sm:text-[26px] text-slate-900 tracking-tight leading-tight">
              Help & Enquiry
            </h2>
            <p className="font-hanken mt-1 text-xs sm:text-sm text-slate-500 font-normal">
              Ask us about fees, deployment, eligibility or refunds.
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
        <form onSubmit={handleSubmit} className="p-6 sm:p-7 pt-5 space-y-4 font-hanken">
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
                placeholder="Your name"
                className={`w-full h-11 px-3.5 text-xs sm:text-sm rounded-xl border ${
                  errors.fullName ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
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
                placeholder="Your mobile number"
                className={`w-full h-11 px-3.5 text-xs sm:text-sm rounded-xl border ${
                  errors.mobileNumber ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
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
              className={`w-full h-11 px-3.5 text-xs sm:text-sm rounded-xl border ${
                errors.email ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
              } bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors`}
            />
            {errors.email && (
              <p className="mt-1 text-[11px] text-red-500 font-medium">{errors.email}</p>
            )}
          </div>

          {/* Topic Select */}
          <div>
            <Select
              label="What would you like to know?"
              required
              value={formData.topic}
              onChange={(val) => {
                setFormData((prev) => ({ ...prev, topic: val }));
                if (errors.topic) setErrors((prev) => ({ ...prev, topic: "" }));
              }}
              options={TOPIC_OPTIONS}
              placeholder="Select a topic"
              error={errors.topic}
            />
          </div>

          {/* Question Textarea */}
          <div>
            <label className="block text-xs sm:text-[13px] font-bold text-slate-900 mb-1.5">
              Your Question *
            </label>
            <textarea
              name="question"
              rows={4}
              value={formData.question}
              onChange={handleChange}
              placeholder="Write your question here..."
              className={`w-full p-3.5 text-xs sm:text-sm rounded-xl border ${
                errors.question ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-[#2563EB]"
              } bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors resize-none`}
            />
            {errors.question && (
              <p className="mt-1 text-[11px] text-red-500 font-medium">{errors.question}</p>
            )}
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
                  <span>Submit Enquiry</span>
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
