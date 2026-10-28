import React, { useState, useEffect } from "react";
import {
  X,
  IndianRupee,
  SquareDot,
  GraduationCap,
  Rocket,
  Compass,
  Star,
  ChevronDown,
  AlertCircle,
} from "lucide-react";

const getSectionIcon = (iconType) => {
  switch (iconType) {
    case "rupee":
      return <IndianRupee className="w-5 h-5 text-blue-600" />;
    case "freeJob":
      return <SquareDot className="w-5 h-5 text-blue-600" />;
    case "internship":
      return <GraduationCap className="w-5 h-5 text-blue-600" />;
    case "launchpad":
      return <Rocket className="w-5 h-5 text-blue-600" />;
    case "careerSupport":
      return <Compass className="w-5 h-5 text-blue-600" />;
    case "star":
      return <Star className="w-5 h-5 text-blue-600" fill="currentColor" />;
    default:
      return <IndianRupee className="w-5 h-5 text-blue-600" />;
  }
};

export default function EditPricingModal({ section, isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    if (section) {
      setFormData(JSON.parse(JSON.stringify(section)));
    }
  }, [section]);

  if (!isOpen || !formData) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePlanPriceChange = (planKey, value) => {
    setFormData((prev) => ({
      ...prev,
      plans: {
        ...prev.plans,
        [planKey]: {
          ...prev.plans[planKey],
          price: Number(value) || 0,
        },
      },
    }));
  };

  const handleToggleAvailability = () => {
    setFormData((prev) => ({
      ...prev,
      isAvailable: !prev.isAvailable,
    }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150 font-['Inter',sans-serif]">
      <div
        className="bg-white rounded-2xl shadow-xl border border-slate-100 max-w-lg w-full overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 pb-4 flex items-start justify-between border-b border-slate-100">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50/70 flex items-center justify-center shrink-0">
              {getSectionIcon(formData.iconType)}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                Edit {formData.title}
              </h2>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Update the pricing, limits, and availability for this section.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={15} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Section Availability Toggle Card */}
          <div className="rounded-xl border border-blue-100/80 bg-blue-50/20 p-4 flex items-center justify-between">
            <div>
              <h4 className="text-xs sm:text-sm font-semibold text-slate-900">
                Section availability
              </h4>
              <p className="text-xs text-slate-500 font-normal mt-0.5">
                Turn this option on or off in the demo.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={formData.isAvailable}
              onClick={handleToggleAvailability}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                formData.isAvailable ? "bg-blue-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                  formData.isAvailable ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Form Fields: Paid Job Post */}
          {formData.id === "paidJobPost" && (
            <div className={`space-y-4 transition-opacity ${!formData.isAvailable ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Price per job
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.pricePerJob}
                      onChange={(e) => handleChange("pricePerJob", Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Application capacity
                  </label>
                  <div className="relative">
                    <select
                      disabled={!formData.isAvailable}
                      value={formData.applicationCapacity}
                      onChange={(e) => handleChange("applicationCapacity", e.target.value)}
                      className="w-full appearance-none px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white pr-8"
                    >
                      <option value="Set a limit">Set a limit</option>
                      <option value="Unlimited">Unlimited</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Applications per job
                  </label>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={formData.applicationsPerJob}
                    onChange={(e) => handleChange("applicationsPerJob", Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Visibility duration (days)
                  </label>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={formData.visibilityDuration}
                    onChange={(e) => handleChange("visibilityDuration", Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Form Fields: Free Job Post */}
          {formData.id === "freeJobPost" && (
            <div className={`space-y-4 transition-opacity ${!formData.isAvailable ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Job posts per month
                  </label>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={formData.jobPostsPerMonth}
                    onChange={(e) => handleChange("jobPostsPerMonth", Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Applications per job
                  </label>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={formData.applicationsPerJob}
                    onChange={(e) => handleChange("applicationsPerJob", Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Job post live duration (days)
                </label>
                <input
                  type="number"
                  disabled={!formData.isAvailable}
                  value={formData.postLiveDuration}
                  onChange={(e) => handleChange("postLiveDuration", Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                />
                <span className="text-[11px] text-slate-400 font-normal mt-1 block">
                  How long the job post remains visible.
                </span>
              </div>
            </div>
          )}

          {/* Form Fields: Career Support */}
          {formData.id === "careerSupport" && (
            <div className={`space-y-4 transition-opacity ${!formData.isAvailable ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    1 month plan
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.plans?.oneMonth?.price || 199}
                      onChange={(e) => handlePlanPriceChange("oneMonth", e.target.value)}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    3 months plan
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.plans?.threeMonths?.price || 499}
                      onChange={(e) => handlePlanPriceChange("threeMonths", e.target.value)}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    6 months plan
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.plans?.sixMonths?.price || 599}
                      onChange={(e) => handlePlanPriceChange("sixMonths", e.target.value)}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    1 year plan
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.plans?.oneYear?.price || 999}
                      onChange={(e) => handlePlanPriceChange("oneYear", e.target.value)}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Form Fields: Internship Program */}
          {formData.id === "internshipProgram" && (
            <div className={`space-y-4 transition-opacity ${!formData.isAvailable ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Program amount
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.programAmount}
                      onChange={(e) => handleChange("programAmount", Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Selection timeline (days)
                  </label>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={formData.selectionTimeline}
                    onChange={(e) => handleChange("selectionTimeline", Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Program name
                </label>
                <input
                  type="text"
                  disabled={!formData.isAvailable}
                  value={formData.programName || ""}
                  onChange={(e) => handleChange("programName", e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                />
              </div>
            </div>
          )}

          {/* Form Fields: Corporate Launchpad */}
          {formData.id === "corporateLaunchpad" && (
            <div className={`space-y-4 transition-opacity ${!formData.isAvailable ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Total amount
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.totalAmount}
                      onChange={(e) => handleChange("totalAmount", Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Program duration (months)
                  </label>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={formData.programDuration}
                    onChange={(e) => handleChange("programDuration", Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Registration charge
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.registrationCharge}
                      onChange={(e) => handleChange("registrationCharge", Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Candidate waitlist
                  </label>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={formData.candidateWaitlist}
                    onChange={(e) => handleChange("candidateWaitlist", Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deployment commitment (days)
                </label>
                <input
                  type="number"
                  disabled={!formData.isAvailable}
                  value={formData.deploymentCommitment}
                  onChange={(e) => handleChange("deploymentCommitment", Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                />
              </div>
            </div>
          )}

          {/* Form Fields: Premium Opportunities */}
          {formData.id === "premiumOpportunities" && (
            <div className={`space-y-4 transition-opacity ${!formData.isAvailable ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Fee per application
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 text-xs">
                      ₹
                    </span>
                    <input
                      type="number"
                      disabled={!formData.isAvailable}
                      value={formData.feePerApplication}
                      onChange={(e) => handleChange("feePerApplication", Number(e.target.value))}
                      className="w-full pl-7 pr-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 bg-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ONLY show disable message textarea when disabled ("only disable wala message show hoga") */}
          {!formData.isAvailable && (
            <div className="space-y-2 animate-in fade-in duration-200 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-amber-900">
                  Disable message (shown to users while unavailable)
                </label>
                <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                  Only when disabled
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-normal">
                This message will appear on the platform explaining that this service is temporarily disabled.
              </p>
              <textarea
                rows={3}
                value={formData.disabledDescription || ""}
                onChange={(e) => handleChange("disabledDescription", e.target.value)}
                placeholder="Enter message shown to candidates/recruiters when this section is disabled..."
                className="w-full px-3.5 py-2.5 text-xs text-slate-800 border border-amber-300 bg-amber-50/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/30 resize-y"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-slate-100 flex items-center justify-between bg-slate-50/40">
          <span className="text-[11px] text-slate-400 font-normal">
            Demo configuration
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              Save section
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
