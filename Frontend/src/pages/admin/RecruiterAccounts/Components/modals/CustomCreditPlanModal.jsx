import { X } from "lucide-react";

export default function CustomCreditPlanModal({
  isOpen,
  onClose,
  customPlanForm,
  setCustomPlanForm,
  onSave,
  isSaving = false,
  errorMessage = "",
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] font-['Inter',sans-serif]">
      <div className="relative w-full max-w-lg bg-white rounded-xl shadow-xl border border-slate-200/80 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2.5">
          <h3 className="text-base font-semibold text-slate-800">Custom Credit Plan</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        <p className="px-5 text-xs text-slate-400 font-normal leading-relaxed">
          These custom limits apply only to this recruiter. Default Free Plan Limits remain read-only.
        </p>

        {/* Form */}
        <form onSubmit={onSave} className="p-5 space-y-3">
          {errorMessage && (
            <div
              role="alert"
              className="px-3 py-2 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg"
            >
              {errorMessage}
            </div>
          )}
          {/* Row 1: Monthly Job Post Limit & Applications Per Job */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-plan-monthly-limit" className="block text-xs font-medium text-slate-600 mb-1">
                Monthly Job Post Limit
              </label>
              <input
                id="custom-plan-monthly-limit"
                type="number"
                required
                min="1"
                value={customPlanForm.monthlyJobLimit}
                onChange={(e) =>
                  setCustomPlanForm((prev) => ({ ...prev, monthlyJobLimit: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
            <div>
              <label htmlFor="custom-plan-apps-per-job" className="block text-xs font-medium text-slate-600 mb-1">
                Applications Per Job
              </label>
              <input
                id="custom-plan-apps-per-job"
                type="number"
                required
                min="1"
                value={customPlanForm.applicationsPerJob}
                onChange={(e) =>
                  setCustomPlanForm((prev) => ({ ...prev, applicationsPerJob: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
          </div>

          {/* Row 2: Website Visibility (Days) & Plan Price (₹) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-plan-visibility-days" className="block text-xs font-medium text-slate-600 mb-1">
                Website Visibility (Days)
              </label>
              <input
                id="custom-plan-visibility-days"
                type="number"
                required
                min="1"
                value={customPlanForm.visibilityDays}
                onChange={(e) =>
                  setCustomPlanForm((prev) => ({ ...prev, visibilityDays: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
            <div>
              <label htmlFor="custom-plan-price" className="block text-xs font-medium text-slate-600 mb-1">
                Plan Price (₹)
              </label>
              <input
                id="custom-plan-price"
                type="number"
                required
                min="0"
                value={customPlanForm.planPrice}
                onChange={(e) =>
                  setCustomPlanForm((prev) => ({ ...prev, planPrice: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
          </div>

          {/* Row 3: Plan Start Date & Plan Expiry Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="custom-plan-start-date" className="block text-xs font-medium text-slate-600 mb-1">
                Plan Start Date
              </label>
              <input
                id="custom-plan-start-date"
                type="date"
                required
                value={customPlanForm.startDate}
                onChange={(e) =>
                  setCustomPlanForm((prev) => ({ ...prev, startDate: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
            <div>
              <label htmlFor="custom-plan-expiry-date" className="block text-xs font-medium text-slate-600 mb-1">
                Plan Expiry Date
              </label>
              <input
                id="custom-plan-expiry-date"
                type="date"
                required
                value={customPlanForm.expiryDate}
                onChange={(e) =>
                  setCustomPlanForm((prev) => ({ ...prev, expiryDate: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-4 py-2 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-4.5 py-2 text-xs font-medium text-white bg-[#0066FF] hover:bg-blue-600 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Custom Plan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

