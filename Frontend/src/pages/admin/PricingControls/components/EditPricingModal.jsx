import { useState, memo } from "react";
import {
  IndianRupee,
  SquareDot,
  GraduationCap,
  Rocket,
  Compass,
  Star,
  ChevronDown,
  Save,
} from "lucide-react";
import { SECTION_FIELD_CONFIG } from "../data/pricingControlsData";
import { AdminModal } from "../../../../components/admin/common";

const ICONS_MAP = {
  rupee: IndianRupee,
  freeJob: SquareDot,
  internship: GraduationCap,
  launchpad: Rocket,
  careerSupport: Compass,
  star: Star,
};

function EditPricingModalComponent({ section, isOpen, onClose, onSave }) {
  const [prevSection, setPrevSection] = useState(section);
  const [formData, setFormData] = useState(() =>
    section ? JSON.parse(JSON.stringify(section)) : null
  );

  if (section !== prevSection) {
    setPrevSection(section);
    setFormData(section ? JSON.parse(JSON.stringify(section)) : null);
  }

  if (!isOpen || !formData) return null;

  const fields = SECTION_FIELD_CONFIG[formData.id] || [];
  const IconComponent = ICONS_MAP[formData.iconType] || IndianRupee;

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
          ...prev.plans?.[planKey],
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

  const footer = (
    <>
      <button
        type="button"
        onClick={onClose}
        className="px-3.5 py-1.5 text-xs font-normal text-slate-600 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
      >
        Cancel
      </button>
      <button
        type="button"
        onClick={handleSave}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-[#005DF6] hover:bg-blue-700 rounded-lg shadow-2xs transition-colors cursor-pointer"
      >
        <Save size={13} />
        <span>Save section</span>
      </button>
    </>
  );

  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit ${formData.title}`}
      subtitle="Update parameters, quotas, and service availability."
      icon={
        <IconComponent
          className="w-4 h-4"
          fill={formData.iconType === "star" ? "currentColor" : "none"}
        />
      }
      footer={footer}
    >
      {/* Availability Toggle */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3.5 flex items-center justify-between">
        <div className="space-y-0.5">
          <span className="text-xs font-medium text-slate-700 block">
            Service Availability
          </span>
          <p className="text-[11px] text-slate-400 font-light">
            {formData.isAvailable
              ? "Service is active and visible across portals."
              : "Service is disabled and hidden from users."}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={formData.isAvailable}
          onClick={handleToggleAvailability}
          className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            formData.isAvailable ? "bg-[#005DF6]" : "bg-slate-300"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
              formData.isAvailable ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Dynamic Regular Form Fields */}
      {fields.length > 0 && (
        <div
          className={`space-y-3.5 transition-opacity ${
            !formData.isAvailable ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {fields.map((f) => {
              const isSelect = f.type === "select";
              const isCurrency = f.type === "currency";
              const isNumber = f.type === "number";

              return (
                <div key={f.key} className={f.fullWidth ? "sm:col-span-2" : ""}>
                  <label className="block text-xs font-normal text-slate-600 mb-1">
                    {f.label} {f.prefix ? `(${f.prefix})` : ""}
                  </label>

                  {isSelect ? (
                    <div className="relative">
                      <select
                        disabled={!formData.isAvailable}
                        value={formData[f.key] || ""}
                        onChange={(e) => handleChange(f.key, e.target.value)}
                        className="w-full appearance-none px-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white pr-7"
                      >
                        {(f.options || []).map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  ) : isCurrency ? (
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 text-xs font-light">
                        {f.prefix || "₹"}
                      </span>
                      <input
                        type="number"
                        disabled={!formData.isAvailable}
                        value={formData[f.key] ?? ""}
                        onChange={(e) => handleChange(f.key, Number(e.target.value))}
                        className="w-full pl-6 pr-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                      />
                    </div>
                  ) : (
                    <div>
                      <input
                        type={isNumber ? "number" : "text"}
                        disabled={!formData.isAvailable}
                        value={formData[f.key] ?? ""}
                        onChange={(e) =>
                          handleChange(
                            f.key,
                            isNumber ? Number(e.target.value) : e.target.value
                          )
                        }
                        className="w-full px-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                      />
                      {f.helpText && (
                        <span className="text-[11px] text-slate-400 font-light mt-1 block">
                          {f.helpText}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Specialized: Career Support Multi-Plan Inputs */}
      {formData.id === "careerSupport" && formData.plans && (
        <div
          className={`space-y-3.5 transition-opacity ${
            !formData.isAvailable ? "opacity-50 pointer-events-none" : ""
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {Object.entries(formData.plans).map(([key, plan]) => (
              <div key={key}>
                <label className="block text-xs font-normal text-slate-600 mb-1">
                  {plan.label} (₹)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 text-xs font-light">
                    ₹
                  </span>
                  <input
                    type="number"
                    disabled={!formData.isAvailable}
                    value={plan.price ?? ""}
                    onChange={(e) => handlePlanPriceChange(key, e.target.value)}
                    className="w-full pl-6 pr-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disabled Notice Textarea */}
      {!formData.isAvailable && (
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <label className="block text-xs font-medium text-amber-900">
            Disabled message (shown to users)
          </label>
          <textarea
            rows={3}
            value={formData.disabledDescription || ""}
            onChange={(e) => handleChange("disabledDescription", e.target.value)}
            placeholder="Enter message shown to candidates/recruiters..."
            className="w-full px-3 py-2 text-xs font-light text-slate-700 border border-amber-200 bg-amber-50/30 rounded-lg focus:outline-none focus:border-amber-400 resize-y"
          />
        </div>
      )}
    </AdminModal>
  );
}

const EditPricingModal = memo(EditPricingModalComponent);
export default EditPricingModal;
