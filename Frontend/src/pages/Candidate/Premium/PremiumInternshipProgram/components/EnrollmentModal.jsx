import React, { useState, useEffect } from "react";
import { X, ArrowRight, Loader2, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import Select from "../../../../../components/Common_ui/Select/Select";
import { getCandidateEmail, addPremiumApplication } from "../../../../../services/candidate/candidateServices";

const DOMAINS = [
  "Web Development",
  "Mobile App Development",
  "Artificial Intelligence (Al)",
  "Machine Learning",
  "Data Analytics",
  "Cloud Computing",
  "Cyber Security",
  "Site Reliability Engineering (SRE)",
  "Full Stack Development",
  "Data Administration",
  "Product Management",
  "Finance",
  "Sales",
  "Human Resource",
  "Business Development",
  "Graphic Design",
  "ERP & SAP",
  "Oracle Technologies",
  "CRM Management",
  "Game Development",
  "Animation & VFX",
  "Media & Entertainment",
  "Automotive Engineering",
  "Intellectual Property (IP)",
  "Software Development",
  "Data Science",
  "UI/UX Design",
  "Digital Marketing",
  "Others"
];

export default function EnrollmentModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
    domain: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Pre-fill user information if available
  useEffect(() => {
    if (!isOpen) return;

    // Check localStorage user
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const u = JSON.parse(storedUser);
        setFormData((prev) => ({
          ...prev,
          fullName: prev.fullName || u.full_name || u.name || `${u.first_name || ""} ${u.last_name || ""}`.trim(),
          email: prev.email || u.email || "",
          whatsapp: prev.whatsapp || u.contactNumber || u.phone || u.mobile || "",
        }));
      }
    } catch {
      // Ignore
    }

    // Try fetching from auth/me
    const fetchMe = async () => {
      try {
        const res = await getCandidateEmail();
        if (res?.success && res.data) {
          const user = res.data.user || res.data;
          setFormData((prev) => ({
            ...prev,
            fullName: prev.fullName || user.full_name || user.name || `${user.first_name || ""} ${user.last_name || ""}`.trim(),
            email: prev.email || user.email || "",
            whatsapp: prev.whatsapp || user.contactNumber || user.phone || user.mobile || "",
          }));
        }
      } catch {
        // Ignore
      }
    };
    fetchMe();
  }, [isOpen]);

  // Lock body scroll when modal is open to prevent page scroll
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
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
    const errs = {};
    if (!formData.fullName.trim()) {
      errs.fullName = "Please enter your full name";
    }
    if (!formData.email.trim()) {
      errs.email = "Please enter your email address";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.whatsapp.trim()) {
      errs.whatsapp = "Please enter your WhatsApp number";
    } else if (!/^\d{10}$/.test(formData.whatsapp.trim().replace(/\D/g, ""))) {
      errs.whatsapp = "Please enter a valid 10-digit WhatsApp number";
    }
    if (!formData.domain) {
      errs.domain = "Please select a preferred domain";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      try {
        await addPremiumApplication({
          personalInformation: {
            fullName: formData.fullName,
            email: formData.email,
            contactNumber: formData.whatsapp,
          },
          domain: formData.domain,
          programType: "Internship Program",
          serviceCharge: 10000,
        });
      } catch (saveErr) {
        console.warn("Could not sync application backend:", saveErr);
      }

      toast.success("Enrollment details submitted! Processing payment...");
      setTimeout(() => {
        setIsSubmitting(false);
        onClose();
        toast.success("Ready for payment gateway integration (₹10,000)");
      }, 1000);
    } catch (err) {
      console.error(err);
      toast.error("An error occurred. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Dialog */}
      <div
        className="relative w-full max-w-[700px] bg-white rounded-[24px] sm:rounded-[28px] p-5 sm:p-7 shadow-[0_25px_70px_rgba(0,18,60,0.25)] border border-slate-150/70 transition-all animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar: Badge & Close */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EEF4FF] border border-blue-100 text-[#0052CC] font-bold text-[11px] tracking-wider uppercase">
            INTERNSHIP PROGRAM
          </span>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] active:scale-95 text-[#64748B] hover:text-[#0F172A] flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Title */}
        <h2 className="font-black text-2xl sm:text-[28px] text-[#0F172A] tracking-[-0.025em] leading-tight mt-4">
          Complete Your Enrollment
        </h2>

        {/* Info Paragraphs */}
        <div className="mt-2.5 space-y-2">
          <p className="text-[13px] sm:text-[13.5px] text-[#475569] leading-relaxed font-normal">
            Pay <strong className="font-extrabold text-[#0052CC]">₹10,000</strong> to complete your enrollment. After successful payment, your profile will be added to the enrolled candidate list.
          </p>

          <p className="text-[12.5px] sm:text-[13px] text-[#475569] leading-relaxed font-normal">
            <strong className="font-bold text-[#0052CC]">30-day internship selection assurance.</strong> If not selected within 30 days, the 100% refund policy applies according to program terms.
          </p>
        </div>

        {/* Enrollment Form */}
        <form onSubmit={handleSubmit} className="mt-5 sm:mt-6 space-y-3.5 sm:space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-[13px] font-bold text-[#0F172A] mb-1.5 tracking-tight">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`w-full h-12 rounded-xl border px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] hover:border-slate-300 focus:outline-none focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/10 transition-all ${errors.fullName ? "border-red-400 bg-red-50/20" : "border-[#E2E8F0] bg-white"
                }`}
            />
            {errors.fullName && (
              <p className="text-[11.5px] text-red-500 font-medium mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-[13px] font-bold text-[#0F172A] mb-1.5 tracking-tight">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full h-12 rounded-xl border px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] hover:border-slate-300 focus:outline-none focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/10 transition-all ${errors.email ? "border-red-400 bg-red-50/20" : "border-[#E2E8F0] bg-white"
                }`}
            />
            {errors.email && (
              <p className="text-[11.5px] text-red-500 font-medium mt-1">{errors.email}</p>
            )}
          </div>

          {/* WhatsApp Number */}
          <div>
            <label className="block text-[13px] font-bold text-[#0F172A] mb-1.5 tracking-tight">
              WhatsApp Number *
            </label>
            <input
              type="tel"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="Enter WhatsApp number"
              maxLength={15}
              className={`w-full h-12 rounded-xl border px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] hover:border-slate-300 focus:outline-none focus:border-[#0052CC] focus:ring-4 focus:ring-[#0052CC]/10 transition-all ${errors.whatsapp ? "border-red-400 bg-red-50/20" : "border-[#E2E8F0] bg-white"
                }`}
            />
            {errors.whatsapp && (
              <p className="text-[11.5px] text-red-500 font-medium mt-1">{errors.whatsapp}</p>
            )}
          </div>

          {/* Preferred Domain */}
          <Select
            label="Preferred Domain"
            required
            value={formData.domain}
            onChange={(val) => {
              setFormData((prev) => ({ ...prev, domain: val }));
              if (errors.domain) {
                setErrors((prev) => ({ ...prev, domain: "" }));
              }
            }}
            options={DOMAINS}
            placeholder="Select domain"
            error={errors.domain}
            searchable
          />

          {/* Proceed to Payment Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 sm:h-[50px] inline-flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] active:scale-[0.99] disabled:opacity-75 text-white font-bold text-[14.5px] sm:text-[15.5px] rounded-xl shadow-[0_8px_20px_rgba(0,82,204,0.25)] hover:shadow-[0_12px_28px_rgba(0,82,204,0.35)] transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Payment...</span>
                </>
              ) : (
                <>
                  <span>Proceed to Payment — ₹10,000</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </>
              )}
            </button>
          </div>

          {/* Micro trust note */}
          <div className="pt-1 flex items-center justify-center gap-1.5 text-slate-400 text-[11px] font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>256-bit encrypted • 100% money-back assurance</span>
          </div>
        </form>
      </div>
    </div>
  );
}
