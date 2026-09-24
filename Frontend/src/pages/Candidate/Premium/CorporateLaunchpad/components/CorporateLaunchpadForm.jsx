import React, { useState, useEffect, useRef } from "react";
import {
  Check,
  ChevronDown,
  Clock3,
  Monitor,
  BriefcaseBusiness,
  Headphones,
  ArrowRight,
  Save,
} from "lucide-react";

// =====
// SELECT FIELD (Custom Dropdown)
// =====
const SelectField = ({
  label,
  value,
  onChange,
  options = [],
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleScroll = (event) => {
      if (dropdownRef.current && dropdownRef.current.contains(event.target)) {
        return;
      }
      setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("scroll", handleScroll, true);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll, true);
    };
  }, [isOpen]);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className="w-full relative" ref={dropdownRef}>
      <label className="mb-2 block text-[12px] font-medium text-[#5E6B7E]">
        {label}
        <span className="ml-1 text-[#E02B2B]">*</span>
      </label>

      {/* TRIGGER BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`
          flex h-[48px] w-full items-center justify-between rounded-[8px] border bg-white px-3.5 text-left text-[14px] transition cursor-pointer outline-none
          ${error
            ? "border-[#E02B2B] focus:ring-1 focus:ring-[#E02B2B]/20"
            : "border-[#D4DEEB]"
          }
        `}
      >
        <span className={value ? "text-[#1E293B] font-medium" : "text-[#98A2B3]"}>
          {value || "Select an Option"}
        </span>
        <ChevronDown
          size={18}
          className={`text-[#64748B] transition-transform duration-200 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      {/* DROPDOWN MENU */}
      {isOpen && (
        <div className="absolute left-0 top-[calc(100%+6px)] z-50 w-[72%] min-w-[190px] overflow-hidden rounded-[12px] border border-[#CBD5E1] bg-white shadow-[0_10px_25px_rgba(0,0,0,0.12)]">
          {/* FIXED TOP HEADER: Select an Option */}
          <div className="bg-white p-1.5 pb-0">
            <button
              type="button"
              onClick={() => handleSelect("")}
              className={`flex w-full cursor-pointer items-center gap-2 rounded-[8px] px-3 py-2 text-left text-[14px] text-[#64748B] transition hover:bg-[#F1F5F9] ${!value ? "bg-[#F1F5F9] font-medium text-[#1E293B]" : ""
                }`}
            >
              <Check size={16} className="text-[#64748B]" />
              <span>Select an Option</span>
            </button>
            <div className="mt-1 border-b-2 border-gray-400" />
          </div>

          {/* SCROLLABLE OPTIONS LIST */}
          <div className="max-h-[210px] overflow-y-auto p-1.5 pt-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-gray-400">
            {options.map((option, idx) => {
              const isSelected = value === option;
              return (
                <button
                  type="button"
                  key={`${option}-${idx}`}
                  onClick={() => handleSelect(option)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-[8px] px-3 py-2 text-left text-[14px] transition ${isSelected
                    ? "bg-[#EAF2FF] font-semibold text-[#2463E8]"
                    : "text-[#1E293B] hover:bg-[#F8FAFC]"
                    }`}
                >
                  <span>{option}</span>
                  {isSelected && <Check size={16} className="text-[#2463E8]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {error && (
        <p className="mt-1.5 text-[12px] font-medium text-[#E02B2B]">
          {error}
        </p>
      )}
    </div>
  );
};

// =====
// TEXT FIELD
// =====
const TextField = ({ label, value, onChange, error }) => {
  return (
    <div>
      <label className="mb-2 block text-[12px] font-medium text-[#5E6B7E]">
        {label}
        {!label.includes("(Optional)") && (
          <span className="ml-1 text-[#E02B2B]">*</span>
        )}
      </label>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`
          h-[48px]
          w-full
          rounded-[6px]
          border
          bg-white
          px-3
          text-[14px]
          text-[#344054]
          outline-none
          transition
          ${error
            ? "border-[#E02B2B]"
            : "border-[#D4DEEB] focus:border-[#2874EF] focus:ring-1 focus:ring-[#2874EF]/20"
          }
        `}
      />

      {error && (
        <p className="mt-1.5 text-[12px] font-medium text-[#E02B2B]">
          {error}
        </p>
      )}
    </div>
  );
};

// =====
// TEXT AREA FIELD
// =====
const TextAreaField = ({ label, value, onChange, error }) => {
  return (
    <div>
      <label className="mb-2 block text-[12px] font-medium text-[#5E6B7E]">
        {label}
        <span className="ml-1 text-[#E02B2B]">*</span>
      </label>

      <textarea
        rows={3}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`
          min-h-[82px]
          w-full
          resize-none
          rounded-[6px]
          border
          bg-white
          px-3
          py-2.5
          text-[14px]
          leading-5
          text-[#344054]
          outline-none
          transition
          ${error
            ? "border-[#E02B2B]"
            : "border-[#D4DEEB] focus:border-[#2874EF] focus:ring-1 focus:ring-[#2874EF]/20"
          }
        `}
      />

      {error && (
        <p className="mt-1.5 text-[12px] font-medium text-[#E02B2B]">
          {error}
        </p>
      )}
    </div>
  );
};

// =====
// CHECKBOX FIELD
// =====
const CheckboxField = ({ checked, onChange, children }) => {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="
          mt-[3px]
          h-[16px]
          w-[16px]
          shrink-0
          cursor-pointer
          accent-[#2874EF]
        "
      />
      <span className="text-[13px] leading-[1.6] text-[#536174]">
        {children}
      </span>
    </label>
  );
};

// =====
// DECLARATION WRAPPER
// =====
const DeclarationWrapper = ({ error, children }) => {
  return (
    <div data-form-error={error ? "true" : "false"}>
      {children}
      {error && (
        <p className="ml-7 mt-1 text-[12px] font-medium text-[#E02B2B]">
          {error}
        </p>
      )}
    </div>
  );
};

// =====
// SECTION HEADER
// =====
const SectionHeader = ({ number, title, description }) => {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#2874EF] text-[13px] font-bold text-white">
        {number}
      </div>
      <div>
        <h3 className="text-[18px] font-bold text-[#263244]">{title}</h3>
        <p className="mt-[2px] text-[12px] text-[#929CAB]">{description}</p>
      </div>
    </div>
  );
};

// =====
// PROGRAM FEATURE
// =====
const ProgramFeature = ({ icon, label, value }) => {
  return (
    <div className="flex min-h-[64px] items-center gap-3 rounded-[6px] border border-[#E1E7F0] bg-[#FCFDFF] px-3">
      <div className="text-[#2874EF]">{icon}</div>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-[#7E899B]">
          {label}
        </p>
        <p className="mt-[2px] text-[14px] font-medium text-[#263244]">
          {value}
        </p>
      </div>
    </div>
  );
};

const CorporateLaunchpadForm = ({
  formData,
  errors,
  loading,
  onChange,
  onSaveDraft,
  onSubmit,
}) => {
  return (
    <div className="min-h-screen w-full bg-[#F8FAFD] px-2 py-4 sm:px-3 lg:px-4">
      <div className="mx-auto w-full max-w-[1340px]">
        {/* PAGE HEADER */}
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-[30px] font-bold leading-[36px] text-[#002C87] sm:text-[34px]">
              Corporate Launchpad Program
            </h1>
            <p className="mt-1 text-[14px] text-[#71809A] sm:text-[15px]">
              Complete your application to begin the admission process.
            </p>
          </div>

          <div className="flex h-[64px] w-[145px] shrink-0 items-center justify-between rounded-[8px] border border-[#2874EF] bg-white px-3">
            <div>
              <p className="text-[10px] uppercase text-[#71809A]">Progress</p>
              <p className="text-[13px] font-bold text-[#2463E8]">Step 1 of 2</p>
            </div>
            <div className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#A9C8FF] bg-[#EAF2FF] text-[13px] font-bold text-[#2463E8]">
              50%
            </div>
          </div>
        </div>

        {/* PROGRESS STEPS */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* Active Step */}
          <div className="flex min-h-[66px] items-center gap-3 rounded-[7px] border border-[#2874EF] border-l-[4px] bg-white px-3">
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#2874EF] text-[14px] font-bold text-white">
              1
            </div>
            <div>
              <p className="text-[15px] font-semibold text-[#2463E8]">
                Application Form
              </p>
              <p className="text-[12px] text-[#8997AC]">
                Personal & Career Details
              </p>
            </div>
            <ArrowRight size={18} className="ml-auto text-[#2874EF]" />
          </div>

          {/* Inactive Step */}
          <div className="flex min-h-[66px] items-center gap-3 rounded-[7px] border border-[#DCE3ED] bg-white px-3">
            <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#F1F4F8] text-[14px] font-semibold text-[#A8B2C0]">
              2
            </div>
            <div>
              <p className="text-[15px] font-semibold text-[#9BA7B8]">
                Application Submitted
              </p>
              <p className="text-[12px] text-[#AAB4C2]">Under Review</p>
            </div>
          </div>
        </div>

        {/* PROGRAM OVERVIEW */}
        <section className="mt-4 rounded-[8px] border border-[#BFCBDF] bg-white px-3 py-5 sm:px-4">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
            <div>
              <span className="inline-flex rounded-[4px] bg-[#EAF1FF] px-2 py-1 text-[9px] font-bold uppercase text-[#416DE4]">
                Program Track
              </span>
              <h2 className="mt-2 text-[19px] font-bold text-[#263244]">
                Corporate LaunchPad Program
              </h2>
              <p className="mt-1 text-[12px] text-[#8B98AA]">
                100% Industry-Aligned Job Guarantee Curriculum
              </p>
            </div>

            <div className="lg:text-right">
              <p className="text-[10px] text-[#7E899B]">Program Fee</p>
              <p className="text-[23px] font-bold text-[#0038B3]">₹2,00,000</p>
              <p className="text-[9px] font-semibold text-[#16A76F]">
                Flexible EMI Available
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <ProgramFeature
              icon={<Clock3 size={17} />}
              label="Duration"
              value="12 Months"
            />
            <ProgramFeature
              icon={<Monitor size={17} />}
              label="Projects"
              value="Industry Projects"
            />
            <ProgramFeature
              icon={<BriefcaseBusiness size={17} />}
              label="Mentorship"
              value="Career Mentorship"
            />
            <ProgramFeature
              icon={<Headphones size={17} />}
              label="Support"
              value="Placement Assistance"
            />
          </div>
        </section>

        {/* APPLICATION FORM */}
        <form onSubmit={onSubmit} noValidate>
          {/* 1. CAREER PREFERENCES */}
          <section className="mt-4 rounded-[8px] border border-[#BFCBDF] bg-white px-3 py-5 sm:px-4">
            <SectionHeader
              number="1"
              title="Career Preferences"
              description="Help us align your mentorship & placement tracks"
            />

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* CAREER DOMAIN */}
              <div data-form-error={errors.careerDomain ? "true" : "false"}>
                <SelectField
                  label="Preferred Career Domain"
                  value={formData.careerDomain}
                  onChange={(val) => onChange("careerDomain", val)}
                  error={errors.careerDomain}
                  options={[
                    "Web Development",
                    "Mobile App Development",
                    "Artificial Intelligence (AI)",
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
                    "Business  Development",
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
                    "Others",
                  ]}
                />
              </div>

              {/* JOB ROLE */}
              <div data-form-error={errors.jobRole ? "true" : "false"}>
                <SelectField
                  label="Preferred Job Role"
                  value={formData.jobRole}
                  onChange={(val) => onChange("jobRole", val)}
                  error={errors.jobRole}
                  options={[
                    "Backend Engineer / SDE-1",
                    "Frontend Engineer",
                    "Full Stack Developer",
                    "Software Engineer",
                    "Web Development",
                    "Data Analytics",
                    "Internet Of Things (IoT)",
                    "Cloud Computing",
                    "Quantum Computing",
                    "AR/VR",
                    "Network Engineering",
                    "Automotive Engineering",
                    "Intellectual Property (IP)",
                    "Video Editing",
                    "Aerospace Engineering",
                    "Data Administration",
                    "Product Management",
                    "Finance",
                    "Sales",
                    "Human Resource",
                    "Business  Development",
                    "Graphic Design",
                    "ERP & SAP",
                    "Oracle Technologies",
                    "CRM Management",
                    "Game Development",
                    "Animation & VFX",
                    "Others",
                  ]}
                />
              </div>

              {/* WORK MODE */}
              <div data-form-error={errors.workLocation ? "true" : "false"}>
                <SelectField
                  label="Preferred Work Mode"
                  value={formData.workLocation}
                  onChange={(val) => onChange("workLocation", val)}
                  error={errors.workLocation}
                  options={["On-site", "Remote", "Hybrid", "Open to all"]}
                />
              </div>

              {/* AVAILABILITY */}
              <div data-form-error={errors.availability ? "true" : "false"}>
                <SelectField
                  label="Availability to Join"
                  value={formData.availability}
                  onChange={(val) => onChange("availability", val)}
                  error={errors.availability}
                  options={[
                    "Immediate",
                    "Within a Week",
                    "Within a Month",
                    "Within 2-3 Months",
                  ]}
                />
              </div>
            </div>
          </section>

          {/* 2. SKILLS & EXPERIENCE */}
          <section className="mt-4 rounded-[8px] border border-[#BFCBDF] bg-white px-3 py-5 sm:px-4">
            <SectionHeader
              number="2"
              title="Skills & Experience"
              description="Showcase your practical expertise and links"
            />

            <div className="mt-4 space-y-4">
              {/* TECHNICAL SKILLS */}
              <div data-form-error={errors.skills ? "true" : "false"}>
                <TextField
                  label="Technical Skills"
                  value={formData.skills}
                  onChange={(val) => onChange("skills", val)}
                  error={errors.skills}
                />
              </div>

              {/* PROJECTS */}
              <div data-form-error={errors.projects ? "true" : "false"}>
                <TextAreaField
                  label="Projects"
                  value={formData.projects}
                  onChange={(val) => onChange("projects", val)}
                  error={errors.projects}
                />
              </div>

              {/* OPTIONAL FIELDS */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <TextField
                  label="Internship Experience (Optional)"
                  value={formData.experience}
                  onChange={(val) => onChange("experience", val)}
                />

                <div data-form-error={errors.links ? "true" : "false"}>
                  <TextField
                    label="LinkedIn / GitHub (Optional)"
                    value={formData.links}
                    onChange={(val) => onChange("links", val)}
                    error={errors.links}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 3. CANDIDATE DECLARATION */}
          <section className="mt-4 rounded-[8px] border border-[#BFCBDF] bg-white px-3 py-5 sm:px-4">
            <SectionHeader
              number="3"
              title="Candidate Declaration"
              description="Confirm your information before submitting"
            />

            <div className="mt-4 space-y-3">
              {/* DECLARATION 1 */}
              <DeclarationWrapper error={errors.declaration1}>
                <CheckboxField
                  checked={formData.declaration1}
                  onChange={(val) => onChange("declaration1", val)}
                >
                  <strong>Information Accuracy:</strong> I confirm that all
                  details provided in this application are accurate, authentic,
                  and subject to verification by the HireShala admissions
                  committee.
                </CheckboxField>
              </DeclarationWrapper>

              {/* DECLARATION 2 */}
              <DeclarationWrapper error={errors.declaration2}>
                <CheckboxField
                  checked={formData.declaration2}
                  onChange={(val) => onChange("declaration2", val)}
                >
                  <strong>Terms & Conditions:</strong> I agree to the HireShala
                  Terms of Service and Corporate LaunchPad application
                  guidelines.
                </CheckboxField>
              </DeclarationWrapper>

              {/* DECLARATION 3 */}
              <DeclarationWrapper error={errors.declaration3}>
                <CheckboxField
                  checked={formData.declaration3}
                  onChange={(val) => onChange("declaration3", val)}
                >
                  <strong>Privacy Policy:</strong> I consent to the storage and
                  processing of my candidate profile in accordance with the
                  HireShala Privacy Policy.
                </CheckboxField>
              </DeclarationWrapper>

              {/* DECLARATION 4 */}
              <DeclarationWrapper error={errors.declaration4}>
                <CheckboxField
                  checked={formData.declaration4}
                  onChange={(val) => onChange("declaration4", val)}
                >
                  <strong>Program Policy:</strong> I acknowledge and agree to
                  abide by the Corporate LaunchPad attendance, academic
                  performance, and code of conduct policies.
                </CheckboxField>
              </DeclarationWrapper>
            </div>
          </section>

          {/* ACTION BAR */}
          <div className="mt-4 border-t border-[#E5EAF2] bg-white py-4">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* SAVE DRAFT */}
              <button
                type="button"
                onClick={onSaveDraft}
                className="flex min-h-[56px] items-center gap-3 rounded-[8px] border border-[#AEBED3] bg-white px-4 text-left transition hover:bg-[#F7F9FC] cursor-pointer"
              >
                <Save size={17} className="shrink-0 text-[#637895]" />
                <span className="flex flex-col">
                  <span className="text-[16px] font-semibold leading-5 text-[#39465A]">
                    Save Draft
                  </span>
                  <span className="text-[12px] font-normal leading-5 text-[#A0AEC0]">
                    You can continue later
                  </span>
                </span>
              </button>

              {/* SUBMIT */}
              <button
                type="submit"
                disabled={loading}
                className={`flex min-h-[62px] items-center justify-center gap-2 rounded-[8px] bg-[linear-gradient(180deg,#003996_0%,#005DF6_100%)] px-5 text-white shadow-sm transition hover:brightness-105 sm:min-w-[225px] ${loading ? "opacity-70 cursor-not-allowed" : "cursor-pointer"
                  }`}
              >
                <span className="flex flex-col items-start">
                  <span className="text-[16px] font-semibold leading-5">
                    {loading ? "Submitting..." : "Submit Application"}
                  </span>
                  <span className="text-[12px] font-normal leading-5 text-white/75">
                    Review before final submission
                  </span>
                </span>

                {loading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <ArrowRight size={19} />
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CorporateLaunchpadForm;
