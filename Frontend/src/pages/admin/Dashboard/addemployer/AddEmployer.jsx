import { useState, useRef, useEffect } from "react";
import {
  Building2,
  Upload,
  MapPin,
  ShieldCheck,
  UserRound,
  ChevronDown,
  Image as ImageIcon,
  ArrowLeft,
  Search,
  Check,
} from "lucide-react";

const initialFormData = {
  companyName: "",
  companyEmail: "",
  website: "",
  industry: "",
  companySize: "",
  description: "",
  fullName: "",
  designation: "",
  workEmail: "",
  phone: "",
  address1: "",
  address2: "",
  country: "",
  state: "",
  city: "",
  postalCode: "",
  sendWelcomeEmail: false,
  accountStatus: false,
  logo: null,
};

const industries = [
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "E-commerce",
  "Manufacturing",
  "Consulting",
  "Other",
];

const companySizes = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "501-1000",
  "1000+",
];

const countries = ["India", "United States", "United Kingdom", "Canada"];

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const inputClass =
  "h-[44px] w-full rounded-[9px] border border-[#D8E1EE] bg-white px-3.5 text-[14px] text-[#344054] outline-none placeholder:text-[#98A2B3] transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10";

const labelClass =
  "mb-2 block text-[13px] font-semibold uppercase text-[#344054]";

const cardClass =
  "rounded-[15px] border border-[#E1E7F0] bg-white shadow-[0_1px_3px_rgba(16,24,40,0.04)]";

const AddEmployer = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [logoPreview, setLogoPreview] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    return () => {
      if (logoPreview) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      return {
        ...prev,
        [field]: "",
      };
    });
  };

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    updateField("logo", file);
    if (logoPreview) {
      URL.revokeObjectURL(logoPreview);
    }
    setLogoPreview(URL.createObjectURL(file));
  };

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.companyName.trim()) {
      newErrors.companyName = "Company Name is required";
    }

    if (!formData.companyEmail.trim()) {
      newErrors.companyEmail = "Company Email is required";
    } else if (!emailRegex.test(formData.companyEmail.trim())) {
      newErrors.companyEmail = "Please enter a valid email address";
    }

    if (!formData.industry) {
      newErrors.industry = "Please select Industry";
    }

    if (!formData.companySize) {
      newErrors.companySize = "Please select Company Size";
    }

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.designation.trim()) {
      newErrors.designation = "Designation is required";
    }

    if (!formData.workEmail.trim()) {
      newErrors.workEmail = "Work Email is required";
    } else if (!emailRegex.test(formData.workEmail.trim())) {
      newErrors.workEmail = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "Phone Number must be 10 digits";
    } else if (!/^[6-9]/.test(formData.phone)) {
      newErrors.phone = "Phone Number must start with 6, 7, 8, or 9";
    }

    if (!formData.address1.trim()) {
      newErrors.address1 = "Address Line 1 is required";
    }

    if (!formData.country) {
      newErrors.country = "Please select Country";
    }

    if (!formData.state) {
      newErrors.state = "Please select State";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = "PIN / Postal Code is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event, shouldAddAnother = false) => {
    if (event) event.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (shouldAddAnother) {
      handleReset();
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    if (logoPreview) {
      URL.revokeObjectURL(logoPreview);
    }
    setLogoPreview(null);
    setErrors({});
  };

  return (
    <section className="min-h-screen bg-[#F5F7FB] px-5 py-5">
      {/* Top Header */}
      <div className="mb-4 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-[30px] font-bold leading-tight text-[#101828]">
            Add Employer
          </h1>

          <p className="mt-1 text-[15px] text-[#667085]">
            Add a new employer company to the platform.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full sm:w-[445px]">
            <Search
              size={19}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />

            <input
              type="text"
              placeholder="Search employers, jobs, or actions..."
              className={`${inputClass} pl-10`}
            />
          </div>

          <button
            type="button"
            className="flex h-[44px] items-center justify-center gap-2 rounded-[9px] border border-[#DCE3ED] bg-white px-5 text-[14px] font-semibold text-[#344054] shadow-sm transition hover:bg-[#F8FAFC]"
          >
            <ArrowLeft size={17} />
            Back to Employers
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.4fr_1fr]">
          {/* LEFT COLUMN */}
          <div className="space-y-4">
            {/* Company Information */}
            <SectionCard
              icon={Building2}
              title="Company Information"
            >
              <div className="space-y-4">
                <InputField
                  label="Company Name"
                  required
                  placeholder="Enter company name"
                  value={formData.companyName}
                  maxLength={150}
                  error={errors.companyName}
                  onChange={(e) =>
                    updateField("companyName", e.target.value.slice(0, 150))
                  }
                />

                <InputField
                  label="Company Email"
                  required
                  type="email"
                  placeholder="Enter official company email"
                  value={formData.companyEmail}
                  error={errors.companyEmail}
                  onChange={(e) =>
                    updateField("companyEmail", e.target.value)
                  }
                />

                <InputField
                  label="Website"
                  placeholder="https://www.company.com"
                  value={formData.website}
                  onChange={(e) =>
                    updateField("website", e.target.value)
                  }
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <SelectField
                    label="Industry"
                    required
                    placeholder="Select Industry"
                    value={formData.industry}
                    options={industries}
                    error={errors.industry}
                    onChange={(e) =>
                      updateField("industry", e.target.value)
                    }
                  />

                  <SelectField
                    label="Company Size"
                    required
                    placeholder="Select Company Size"
                    value={formData.companySize}
                    options={companySizes}
                    error={errors.companySize}
                    onChange={(e) =>
                      updateField("companySize", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Description
                  </label>

                  <textarea
                    value={formData.description}
                    maxLength={500}
                    onChange={(e) =>
                      updateField("description", e.target.value.slice(0, 500))
                    }
                    placeholder="Briefly describe the company"
                    className="h-[138px] w-full resize-none rounded-[9px] border border-[#D8E1EE] bg-white px-3.5 py-3 text-[14px] text-[#344054] outline-none placeholder:text-[#98A2B3] transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                  />

                  <div className="mt-1 text-right text-[12px] text-[#98A2B3]">
                    {formData.description.length}/500
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* Contact Person */}
            <SectionCard
              icon={UserRound}
              title="Contact Person Information"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Full Name"
                  required
                  placeholder="Enter full name"
                  value={formData.fullName}
                  maxLength={70}
                  error={errors.fullName}
                  onChange={(e) => {
                    const sanitizedValue = e.target.value
                      .replace(/[0-9]/g, "")
                      .slice(0, 70);
                    updateField("fullName", sanitizedValue);
                  }}
                />

                <InputField
                  label="Designation"
                  required
                  placeholder="Enter designation"
                  value={formData.designation}
                  maxLength={70}
                  error={errors.designation}
                  onChange={(e) =>
                    updateField("designation", e.target.value.slice(0, 70))
                  }
                />

                <InputField
                  label="Work Email"
                  required
                  type="email"
                  placeholder="Enter work email"
                  value={formData.workEmail}
                  error={errors.workEmail}
                  onChange={(e) =>
                    updateField("workEmail", e.target.value)
                  }
                />

                <div>
                  <label className={labelClass}>
                    Phone Number <span className="text-red-500">*</span>
                  </label>

                  <div className="flex gap-2">
                    <div className="flex h-[44px] w-[58px] shrink-0 items-center justify-center rounded-[9px] border border-[#D8E1EE] bg-[#F8FAFC] text-[14px] text-[#475467]">
                      +91
                    </div>

                    <input
                      type="tel"
                      value={formData.phone}
                      maxLength={10}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
                        updateField("phone", val);
                      }}
                      placeholder="Enter phone number"
                      className={`${inputClass} ${
                        errors.phone
                          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                          : ""
                      }`}
                    />
                  </div>
                  {errors.phone ? (
                    <p className="mt-1 text-[12px] font-medium text-red-500">
                      {errors.phone}
                    </p>
                  ) : null}
                </div>
              </div>
            </SectionCard>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-4">
            {/* Company Logo */}
            <SectionCard
              icon={Upload}
              title="Company Logo"
            >
              <div className="flex flex-col items-center justify-center py-5">
                <label
                  htmlFor="company-logo"
                  className="group flex cursor-pointer flex-col items-center"
                >
                  <div className="flex h-[100px] w-[100px] items-center justify-center overflow-hidden rounded-[17px] border-2 border-dashed border-[#CBD7E7] bg-[#F8FAFC] transition group-hover:border-[#2563EB]">
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Company logo"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <ImageIcon
                        size={32}
                        strokeWidth={1.5}
                        className="text-[#B7C5D8]"
                      />
                    )}
                  </div>

                  <p className="mt-4 text-[15px] font-semibold text-[#172B4D]">
                    {logoPreview
                      ? "Change company logo"
                      : "Upload company logo"}
                  </p>

                  <p className="mt-1 text-[13px] text-[#98A2B3]">
                    JPG, PNG or SVG. Max size 2MB.
                  </p>

                  <span className="mt-4 rounded-[8px] border border-[#2563EB] px-5 py-2 text-[14px] font-semibold text-[#2563EB] transition group-hover:bg-[#EFF6FF]">
                    Upload Logo
                  </span>
                </label>

                <input
                  id="company-logo"
                  type="file"
                  accept=".jpg,.jpeg,.png,.svg"
                  onChange={handleLogoChange}
                  className="hidden"
                />
              </div>
            </SectionCard>

            {/* Company Address */}
            <SectionCard
              icon={MapPin}
              title="Company Address"
            >
              <div className="space-y-4">
                <InputField
                  label="Address Line 1"
                  required
                  placeholder="Enter address line 1"
                  value={formData.address1}
                  maxLength={300}
                  error={errors.address1}
                  onChange={(e) =>
                    updateField("address1", e.target.value.slice(0, 300))
                  }
                />

                <InputField
                  label="Address Line 2"
                  placeholder="Enter address line 2 (optional)"
                  value={formData.address2}
                  maxLength={300}
                  onChange={(e) =>
                    updateField("address2", e.target.value.slice(0, 300))
                  }
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <SelectField
                    label="Country"
                    required
                    placeholder="Select Country"
                    value={formData.country}
                    options={countries}
                    error={errors.country}
                    onChange={(e) =>
                      updateField("country", e.target.value)
                    }
                  />

                  <SelectField
                    label="State"
                    required
                    placeholder="Select State"
                    value={formData.state}
                    options={states}
                    error={errors.state}
                    onChange={(e) =>
                      updateField("state", e.target.value)
                    }
                  />

                  <InputField
                    label="City"
                    required
                    placeholder="Enter city"
                    value={formData.city}
                    maxLength={50}
                    error={errors.city}
                    onChange={(e) => {
                      const sanitizedValue = e.target.value
                        .replace(/[0-9]/g, "")
                        .slice(0, 50);
                      updateField("city", sanitizedValue);
                    }}
                  />

                  <InputField
                    label="PIN / Postal Code"
                    required
                    placeholder="Enter PIN / postal code"
                    value={formData.postalCode}
                    maxLength={6}
                    error={errors.postalCode}
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9]/g, "").slice(0, 6);
                      updateField("postalCode", val);
                    }}
                  />
                </div>
              </div>
            </SectionCard>

            {/* Account Settings */}
            <SectionCard
              icon={ShieldCheck}
              title="Employer Account Settings"
            >
              <ToggleField
                title="Send Welcome Email"
                description="Send credentials and welcome email to employer"
                checked={formData.sendWelcomeEmail}
                onChange={(value) =>
                  updateField("sendWelcomeEmail", value)
                }
              />

              <ToggleField
                title="Account Status"
                description="Active employers can post jobs and manage openings"
                checked={formData.accountStatus}
                onChange={(value) =>
                  updateField("accountStatus", value)
                }
              />
            </SectionCard>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="-mt-16 flex flex-wrap items-center gap-3 pb-5">
          <button
            type="submit"
            style={{ background: "linear-gradient(180deg, #003996 0%, #005DF6 100%)" }}
            className="h-[48px] rounded-[8px] bg-[linear-gradient(180deg,#003996_0%,#005DF6_100%)] px-7 text-[14px] font-semibold text-white shadow-sm transition hover:-translate-y-[1px] hover:shadow-md active:scale-[0.98]"
          >
            Save Employer
          </button>

          <button
            type="button"
            onClick={(e) => handleSubmit(e, true)}
            className="h-[48px] rounded-[8px] border border-[#D8E1EE] bg-white px-6 text-[14px] font-medium text-[#344054] transition hover:bg-[#F8FAFC] active:scale-[0.98]"
          >
            Save & Add Another
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="h-[48px] rounded-[8px] border border-[#D8E1EE] bg-white px-6 text-[14px] font-medium text-[#667085] transition hover:bg-[#F8FAFC] active:scale-[0.98]"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

const SectionCard = ({
  icon: Icon,
  title,
  children,
}) => {
  return (
    <div className={cardClass}>
      <div className="flex h-[72px] items-center gap-3 border-b border-[#E8EDF4] px-5">
        <div className="flex h-[36px] w-[36px] items-center justify-center rounded-[9px] bg-[#EFF6FF]">
          <Icon
            size={19}
            strokeWidth={1.8}
            className="text-[#2563EB]"
          />
        </div>

        <h2 className="text-[17px] font-semibold text-[#172B4D]">
          {title}
        </h2>
      </div>

      <div className="p-5">
        {children}
      </div>
    </div>
  );
};

const InputField = ({
  label,
  required = false,
  type = "text",
  placeholder,
  value,
  onChange,
  maxLength,
  showCharCount = false,
  error,
}) => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label className={labelClass}>
          {label}
          {required ? (
            <span className="ml-1 text-red-500">*</span>
          ) : null}
        </label>
        {showCharCount && maxLength ? (
          <span className="text-[12px] text-[#98A2B3]">
            {(value || "").length}/{maxLength}
          </span>
        ) : null}
      </div>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`${inputClass} ${
          error ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""
        }`}
      />
      {error ? (
        <p className="mt-1 text-[12px] font-medium text-red-500">{error}</p>
      ) : null}
    </div>
  );
};

const SelectField = ({
  label,
  required = false,
  placeholder,
  value,
  options = [],
  onChange,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = () => {
    if (!isOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUpward(spaceBelow < 260 && rect.top > spaceBelow);
    }
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (optionValue) => {
    onChange({ target: { value: optionValue } });
    setIsOpen(false);
  };

  let borderStyle = "";
  if (error) {
    borderStyle = "border-red-500 ring-2 ring-red-500/20";
  } else if (isOpen) {
    borderStyle = "border-[#2563EB] ring-2 ring-[#2563EB]/10";
  }

  return (
    <div ref={dropdownRef} className="relative w-full">
      <label className={labelClass}>
        {label}
        {required ? <span className="ml-1 text-red-500">*</span> : null}
      </label>

      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        className={`${inputClass} flex items-center justify-between text-left cursor-pointer ${borderStyle}`}
      >
        <span className={`truncate ${!value ? "text-[#98A2B3]" : "text-[#344054]"}`}>
          {value || placeholder}
        </span>

        <ChevronDown
          size={17}
          className={`shrink-0 text-[#94A3B8] transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#2563EB]" : ""
          }`}
        />
      </button>
      {error ? (
        <p className="mt-1 text-[12px] font-medium text-red-500">{error}</p>
      ) : null}

      {isOpen ? (
        <div
          className={`absolute left-0 z-50 w-full rounded-2xl border border-[#0F172A] bg-white shadow-[0px_10px_30px_rgba(15,23,42,0.15)] overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${
            openUpward ? "bottom-[calc(100%+6px)]" : "top-[calc(100%+6px)]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#E2E8F0] bg-white">
            <Check size={16} strokeWidth={2.5} className="text-[#94A3B8] shrink-0" />
            <span className="text-[14px] text-[#94A3B8] font-normal truncate">
              {placeholder || label}
            </span>
          </div>

          {/* Options */}
          <div className="max-h-[200px] overflow-y-auto py-1">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleSelect(option)}
                className={`w-full h-[40px] flex items-center px-4 text-left text-[14px] transition cursor-pointer ${
                  value === option
                    ? "bg-[#EFF6FF] font-semibold text-[#2563EB]"
                    : "text-[#1E293B] hover:bg-[#F8FAFC]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};

const ToggleField = ({
  title,
  description,
  checked,
  onChange,
}) => {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#EDF1F5] py-3 last:border-b-0">
      <div>
        <p className="text-[15px] font-semibold text-[#172B4D]">
          {title}
        </p>

        <p className="mt-1 text-[13px] text-[#718096]">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={title}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`flex h-[28px] w-[50px] shrink-0 items-center rounded-full p-[4px] transition-colors duration-200 ${
          checked ? "bg-[#2563EB]" : "bg-[#D7E0F0]"
        }`}
      >
        <span
          className={`h-[20px] w-[20px] rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? "translate-x-[22px]" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
};

export default AddEmployer;