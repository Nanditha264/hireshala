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

const INPUT_CLASS =
  "w-full px-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white";

// Keeps empty string as-is so the input can be cleared, otherwise converts to Number
const parseNumberInput = (raw) => (raw === "" ? "" : Number(raw));

function HelpText({ text }) {
  if (!text) return null;
  return (
    <span className="text-[11px] text-slate-400 font-light mt-1 block">
      {text}
    </span>
  );
}

// One form field. Early returns replace the old nested ternary chain.
function PricingField({ field, formData, onChange }) {
  const disabled = !formData.isAvailable;

  if (field.type === "textarea") {
    return (
      <div>
        <textarea
          rows={4}
          disabled={disabled}
          value={formData[field.key] ?? ""}
          onChange={(e) => onChange(field.key, e.target.value)}
          placeholder={
            field.placeholder || `Enter ${field.label.toLowerCase()}...`
          }
          className="w-full px-3 py-2 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white resize-y"
        />
        <HelpText text={field.helpText} />
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <div className="relative">
        <select
          disabled={disabled}
          value={formData[field.key] || ""}
          onChange={(e) => onChange(field.key, e.target.value)}
          className="w-full appearance-none px-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white pr-7"
        >
          {(field.options || []).map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>

        <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    );
  }

  if (field.type === "currency") {
    return (
      <div className="relative">
        <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 text-xs font-light">
          {field.prefix || "₹"}
        </span>

        <input
          type="number"
          min="0"
          disabled={disabled}
          value={formData[field.key] ?? ""}
          onChange={(e) =>
            onChange(field.key, parseNumberInput(e.target.value))
          }
          className="w-full pl-6 pr-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
        />
      </div>
    );
  }

  const isNumber = field.type === "number";
  const handleInputChange = (e) => {
    const raw = e.target.value;
    onChange(field.key, isNumber ? parseNumberInput(raw) : raw);
  };

  return (
    <div>
      <input
        type={isNumber ? "number" : "text"}
        disabled={disabled}
        value={formData[field.key] ?? ""}
        onChange={handleInputChange}
        className={INPUT_CLASS}
      />
      <HelpText text={field.helpText} />
    </div>
  );
}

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
  const isStarIcon = formData.iconType === "star";
  const fieldsWrapperClass = formData.isAvailable
    ? "space-y-3.5 transition-opacity"
    : "space-y-3.5 transition-opacity opacity-50 pointer-events-none";
  const toggleTrackClass = formData.isAvailable ? "bg-[#005DF6]" : "bg-slate-300";
  const toggleKnobClass = formData.isAvailable
    ? "translate-x-5"
    : "translate-x-0";
  const availabilityMessage = formData.isAvailable
    ? "Service is active and visible across portals."
    : "Service is disabled and hidden from users.";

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

  const handlePlanDescriptionChange = (planKey, value) => {
    setFormData((prev) => ({
      ...prev,
      plans: {
        ...prev.plans,
        [planKey]: {
          ...prev.plans?.[planKey],
          description: value,
        },
      },
    }));
  };

  const handlePlanFeaturesChange = (planKey, value) => {
    const list = value
      .split(/\r?\n/)
      .map((item) => item.replace(/^\s*[•\-*]\s*/, "").trim())
      .filter(Boolean);

    setFormData((prev) => ({
      ...prev,
      plans: {
        ...prev.plans,
        [planKey]: {
          ...prev.plans?.[planKey],
          features: list,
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

  const handleSave = async () => {
    await onSave(formData);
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
          fill={isStarIcon ? "currentColor" : "none"}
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
            {availabilityMessage}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={formData.isAvailable}
          onClick={handleToggleAvailability}
          className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${toggleTrackClass}`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${toggleKnobClass}`}
          />
        </button>
      </div>

      {/* Dynamic Regular Form Fields */}
      {fields.length > 0 && (
        <div className={fieldsWrapperClass}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {fields.map((f) => (
              <div key={f.key} className={f.fullWidth ? "sm:col-span-2" : ""}>
                <label className="block text-xs font-normal text-slate-600 mb-1">
                  {f.label} {f.prefix ? `(${f.prefix})` : ""}
                </label>

                <PricingField
                  field={f}
                  formData={formData}
                  onChange={handleChange}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Specialized: Career Support Multi-Plan Inputs */}
      {formData.id === "careerSupport" && formData.plans && (
        <div className={fieldsWrapperClass}>
          <div className="space-y-4">
            <div className="border-b border-slate-200 pb-2">
              <h4 className="text-xs font-semibold text-slate-800">
                Career Support Plans &amp; What&apos;s Included
              </h4>
              <p className="text-[11px] text-slate-500 font-light mt-0.5">
                Configure the price, description, and included features for each plan. Features appear on the student Career Support dashboard.
              </p>
            </div>

            <div className="space-y-4">
              {Object.entries(formData.plans).map(([key, plan]) => {
                const featuresText = Array.isArray(plan.features)
                  ? plan.features.join("\n")
                  : "";

                return (
                  <div
                    key={key}
                    className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">
                        {plan.label || key}
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium">
                        Plan ID: {key}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Price */}
                      <div>
                        <label htmlFor={`price-${key}`} className="block text-[11px] font-medium text-slate-600 mb-1">
                          Price (₹)
                        </label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-slate-400 text-xs font-light">
                            ₹
                          </span>
                          <input
                            id={`price-${key}`}
                            type="number"
                            min="0"
                            disabled={!formData.isAvailable}
                            value={plan.price ?? ""}
                            onChange={(e) =>
                              handlePlanPriceChange(key, e.target.value)
                            }
                            className="w-full pl-6 pr-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                          />
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <label htmlFor={`desc-${key}`} className="block text-[11px] font-medium text-slate-600 mb-1">
                          Benefit Summary / Description
                        </label>
                        <input
                          id={`desc-${key}`}
                          type="text"
                          disabled={!formData.isAvailable}
                          value={plan.description || ""}
                          onChange={(e) =>
                            handlePlanDescriptionChange(key, e.target.value)
                          }
                          placeholder="e.g. Ongoing support for 3 months"
                          className="w-full px-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
                        />
                      </div>
                    </div>

                    {/* Features & Benefits */}
                    <div>
                      <label htmlFor={`features-${key}`} className="block text-[11px] font-medium text-slate-600 mb-1">
                        What&apos;s Included Benefits (one per line)
                      </label>
                      <textarea
                        id={`features-${key}`}
                        rows={3}
                        disabled={!formData.isAvailable}
                        defaultValue={featuresText}
                        onChange={(e) =>
                          handlePlanFeaturesChange(key, e.target.value)
                        }
                        placeholder="Resume &amp; Profile Support&#10;1 on 1 Career Guidance&#10;Interview Support&#10;Direct Call/Email/WhatsApp"
                        className="w-full px-3 py-1.5 text-xs font-normal text-slate-800 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white resize-y"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Disabled Notice Textarea */}
      {!formData.isAvailable && (
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <label htmlFor="disabled-description" className="block text-xs font-medium text-amber-900">
            Disabled message (shown to users)
          </label>

          <textarea
            id="disabled-description"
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