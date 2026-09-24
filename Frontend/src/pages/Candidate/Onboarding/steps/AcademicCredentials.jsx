import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, X, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import Header from "../../../Candidate/Onboarding/Components/Header";
import Stepper from "../../../Candidate/Onboarding/Components/Stepper";
import CustomSelect from "../../../Candidate/Onboarding/Components/CustomSelect";
import SaveAndContinue from "../../../Candidate/Onboarding/Components/SaveAndContinue";
import { GraduationCapIcon } from "../../../Candidate/Onboarding/Components/Icons";

import {
  PERCENTAGE_RANGES,
  DEGREES,
  BRANCHES,
  LANGUAGES,
  PROFICIENCY_LEVELS,
} from "../../../Candidate/Onboarding/constants/onboarding";
import { updateCandidateAcademics } from "../../../../services/candidate/candidateServices";
import { formDataStorage } from "../../../../utils/helper/storageHelper";

const CURRENT_YEAR = new Date().getFullYear();
const MIN_YEAR = 1960;
const MAX_YEAR = CURRENT_YEAR + 6;
const MIN_CGPA = 0;
const MAX_CGPA = 10;
const TWELFTH_TYPES = ["12th Standard", "Diploma"];

const LOCATION_REGEX = /^[a-zA-Z\s,-]+$/;
const ALPHA_TEXT_REGEX = /^[a-zA-Z\s.-]+$/;
const COLLEGE_NAME_REGEX = /^[a-zA-Z\s'.-]+$/;
const CGPA_REGEX = /^\d{1,2}(\.\d{1,2})?$/;

// Phone: 44px tall, 16px text (under 16px makes iOS Safari zoom the page in
// on focus). From 768px up these revert to the original 40px / text-sm.
const inputStyle =
  "w-full h-11 md:h-[40px] mt-1 border border-[#C3C6D5] rounded-lg px-4 text-base md:text-sm " +
  "text-[#31373F] outline-none focus:border-[#012C95]";
const sectionHeading =
  "font-bold text-[17px] md:text-[18px] leading-[26px] md:leading-[28px] text-[#1F2937]";

const FORM_STORAGE_KEY = "academic_credentials_form_data";
const LANGUAGES_STORAGE_KEY = "academic_credentials_languages";

const INITIAL_FORM_DATA = {
  tenthPercentage: "",
  twelfthType: "12th Standard",
  twelfthPercentage: "",
  collegeName: "",
  collegeLocation: "",
  degree: "",
  customDegree: "",
  branch: "",
  customBranch: "",
  passingYear: "",
  cgpa: "",
};

// CGPA: digits and a single dot only, max 2 digits before and 2 after the dot
const sanitizeCgpa = (value) => {
  const cleaned = value.replace(/[^\d.]/g, "");
  const parts = cleaned.split(".");
  return parts.length > 1
    ? `${parts[0].slice(0, 2)}.${parts.slice(1).join("").slice(0, 2)}`
    : parts[0].slice(0, 2);
};

// Per-field input cleaning — keyed by field name so handleChange stays flat.
// Any field not listed here is stored exactly as typed.
const FIELD_SANITIZERS = {
  // letters, spaces, apostrophes, periods, hyphens only, max 60 chars
  collegeName: (v) => v.replace(/[^a-zA-Z\s'.-]/g, "").slice(0, 60),
  // letters, spaces, commas, hyphens only, max 50 chars
  collegeLocation: (v) => v.replace(/[^a-zA-Z\s,-]/g, "").slice(0, 50),
  // letters, spaces, hyphens, dots only, max 40 chars
  customDegree: (v) => v.replace(/[^a-zA-Z\s.-]/g, "").slice(0, 40),
  customBranch: (v) => v.replace(/[^a-zA-Z\s.-]/g, "").slice(0, 40),
  passingYear: (v) => v.replace(/\D/g, "").slice(0, 4),
  cgpa: sanitizeCgpa,
};

// ---------- Validation helpers ----------
// Each returns an error message, or "" when the value is fine.

const validateCollegeName = (value) => {
  if (!value.trim()) return "College / Institute Name is required";
  if (!COLLEGE_NAME_REGEX.test(value.trim()))
    return "College Name cannot contain numbers or special characters";
  if (value.trim().length > 60)
    return "College Name cannot exceed 60 characters";
  return "";
};

const validateCollegeLocation = (value) => {
  if (!value.trim()) return "College Location is required";
  if (!LOCATION_REGEX.test(value.trim()))
    return "College Location cannot contain numbers or special characters";
  if (value.trim().length > 50)
    return "College Location cannot exceed 50 characters";
  return "";
};

const validatePassingYear = (value) => {
  if (!value.trim()) return "Passing Year is required";
  if (value.length !== 4) return "Enter a 4 digit year";
  if (Number(value) < MIN_YEAR || Number(value) > MAX_YEAR)
    return `Enter a year between ${MIN_YEAR} and ${MAX_YEAR}`;
  return "";
};

const validateCgpa = (value) => {
  if (!value.trim()) return "CGPA is required";
  if (!CGPA_REGEX.test(value.trim())) return "Enter CGPA like 8.5 or 9.25";
  if (Number(value) < MIN_CGPA || Number(value) > MAX_CGPA)
    return `CGPA must be between ${MIN_CGPA} and ${MAX_CGPA}`;
  return "";
};

// Degree and Branch share a shape: a select, plus a free-text box when "Other"
// is picked. Writes into whichever of the two keys actually failed.
const assignSelectWithOther = (newErrors, keys, values, messages) => {
  if (!values.selected) {
    newErrors[keys.select] = messages.required;
    return;
  }
  if (values.selected !== "Other") return;

  if (!values.custom.trim()) {
    newErrors[keys.custom] = messages.customMissing;
  } else if (!ALPHA_TEXT_REGEX.test(values.custom.trim())) {
    newErrors[keys.custom] = messages.customInvalid;
  }
};

// ---------- Shared pieces ----------

const Field = ({ label, required, error, children }) => (
  <div className="md:col-span-1">
    {label && (
      <label className="text-sm font-medium text-[#64748B]">
        <b>{label}</b>
        {required && <span className="text-red-500">*</span>}
      </label>
    )}
    {children}
    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
  </div>
);

const TextField = ({ icon, ...rest }) => (
  <div className="relative">
    <input
      type="text"
      className={`${inputStyle} ${icon ? "pr-10" : ""}`}
      {...rest}
    />
    {/* offset differs because the input is taller on phones */}
    {icon && (
      <span className="absolute right-3 bottom-[14px] md:bottom-[12px] pointer-events-none">
        {icon}
      </span>
    )}
  </div>
);

// Custom radio matching Figma: filled blue circle w/ white dot
const RadioOption = ({ name, value, label, checked, onChange }) => (
  <label className="flex items-center gap-2 cursor-pointer select-none">
    <span className="relative flex items-center justify-center w-[22px] h-[22px] shrink-0">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        className={`w-[22px] h-[22px] rounded-full flex items-center justify-center transition ${checked ? "bg-[#0B63F6]" : "bg-white border-2 border-[#C3C6D5]"}`}
      >
        {checked && <span className="w-[8px] h-[8px] rounded-full bg-white" />}
      </span>
    </span>
    <span className="font-medium text-[15px] md:text-[16px] leading-[20px] text-[#565656]">
      {label}
    </span>
  </label>
);

const LanguageChip = ({ item, onRemove }) => (
  <span className="h-[32px] px-3 rounded-[8px] bg-[#EEF4FF] border border-[#C3C6D5] flex items-center gap-2 text-[13px] max-w-full">
    <span className="text-[#1A202C] font-medium truncate">{item.language}</span>
    <span className="text-[#7A7F8E] shrink-0">{item.proficiency}</span>
    <button
      type="button"
      onClick={onRemove}
      aria-label={`Remove ${item.language}`}
      className="text-[#7A7F8E] hover:text-[#E02B2B] transition cursor-pointer shrink-0"
    >
      <X size={14} />
    </button>
  </span>
);

// ---------- Main component ----------

function AcademicCredentials() {
  const [formData, setFormData] = useState(() => {
    try {
      const saved = formDataStorage.get(FORM_STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_FORM_DATA, ...saved };
      }
    } catch (e) {
      console.error(
        "Failed to load academic credentials from localStorage:",
        e,
      );
    }
    return INITIAL_FORM_DATA;
  });
  const [languageDraft, setLanguageDraft] = useState({
    language: "",
    customLanguage: "",
    proficiency: "",
  });
  const [addedLanguages, setAddedLanguages] = useState(() => {
    try {
      const saved = formDataStorage.get(LANGUAGES_STORAGE_KEY);
      if (saved && Array.isArray(saved)) return saved;
    } catch (e) {
      console.error("Failed to load languages from localStorage:", e);
    }
    return [];
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const saved = formDataStorage.get(FORM_STORAGE_KEY);
    if (saved) {
      setFormData((prev) => ({ ...prev, ...saved }));
    }
  }, []);

  // Sync formData to localStorage
  useEffect(() => {
    try {
      formDataStorage.save(FORM_STORAGE_KEY, formData);
    } catch (e) {
      console.error("Failed to save academic credentials to localStorage:", e);
    }
  }, [formData]);

  // Sync addedLanguages to localStorage
  useEffect(() => {
    try {
      formDataStorage.save(LANGUAGES_STORAGE_KEY, addedLanguages);
    } catch (e) {
      console.error("Failed to save languages to localStorage:", e);
    }
  }, [addedLanguages]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const sanitize = FIELD_SANITIZERS[name];
    const nextValue = sanitize ? sanitize(value) : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const setTwelfthType = (type) =>
    setFormData((prev) => ({ ...prev, twelfthType: type }));

  const handleDraftChange = (e) => {
    const { name, value } = e.target;

    // Custom Language: letters and spaces only, max 30 chars
    const nextValue =
      name === "customLanguage"
        ? value.replace(/[^a-zA-Z\s-]/g, "").slice(0, 30)
        : value;

    setLanguageDraft((prev) => ({ ...prev, [name]: nextValue }));
    if (errors.languages) setErrors((prev) => ({ ...prev, languages: "" }));
  };

  const handleAddLanguage = () => {
    const { language, customLanguage, proficiency } = languageDraft;
    const finalLanguageName =
      language === "Other" ? (customLanguage || "").trim() : language;

    if (!language || !proficiency) {
      return setErrors((prev) => ({
        ...prev,
        languages: "Select both language and proficiency",
      }));
    }
    if (language === "Other" && !customLanguage?.trim()) {
      return setErrors((prev) => ({
        ...prev,
        languages: "Please specify your language name",
      }));
    }
    if (
      addedLanguages.some(
        (l) => l.language.toLowerCase() === finalLanguageName.toLowerCase(),
      )
    ) {
      return setErrors((prev) => ({
        ...prev,
        languages: `${finalLanguageName} is already added`,
      }));
    }

    setAddedLanguages((prev) => [
      ...prev,
      { language: finalLanguageName, proficiency },
    ]);
    setLanguageDraft({ language: "", customLanguage: "", proficiency: "" });
    setErrors((prev) => ({ ...prev, languages: "" }));
  };

  const handleRemoveLanguage = (language) =>
    setAddedLanguages((prev) => prev.filter((l) => l.language !== language));

  const validateForm = () => {
    const f = formData;
    const newErrors = {};
    const assign = (key, message) => {
      if (message) newErrors[key] = message;
    };

    if (!f.tenthPercentage)
      newErrors.tenthPercentage = "10th percentage range is required";
    if (!f.twelfthPercentage)
      newErrors.twelfthPercentage = `${f.twelfthType} percentage range is required`;

    assign("collegeName", validateCollegeName(f.collegeName));
    assign("collegeLocation", validateCollegeLocation(f.collegeLocation));

    assignSelectWithOther(
      newErrors,
      { select: "degree", custom: "customDegree" },
      { selected: f.degree, custom: f.customDegree },
      {
        required: "Degree is required",
        customMissing: "Please specify your degree",
        customInvalid: "Degree must contain only letters",
      },
    );

    assignSelectWithOther(
      newErrors,
      { select: "branch", custom: "customBranch" },
      { selected: f.branch, custom: f.customBranch },
      {
        required: "Branch / Specialization is required",
        customMissing: "Please specify your specialization",
        customInvalid: "Specialization must contain only letters",
      },
    );

    assign("passingYear", validatePassingYear(f.passingYear));
    assign("cgpa", validateCgpa(f.cgpa));

    if (addedLanguages.length === 0)
      newErrors.languages = "Add at least one language";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      setIsLoading(true);

      // Prepare academic data in the EXACT format expected by backend
      // The backend expects nested structure: schoolEducation and higherEducation
      const academicData = {
        schoolEducation: {
          tenth: {
            percentageRange: formData.tenthPercentage,
          },
          twelfthOrDiploma: {
            type: formData.twelfthType,
            percentageRange: formData.twelfthPercentage,
          },
        },
        higherEducation: {
          collegeName: formData.collegeName.trim(),
          collegeLocation: formData.collegeLocation.trim(),
          degree:
            formData.degree === "Other"
              ? formData.customDegree.trim()
              : formData.degree,
          branch:
            formData.branch === "Other"
              ? formData.customBranch.trim()
              : formData.branch,
          passingYear: parseInt(formData.passingYear, 10),
          cgpa: parseFloat(formData.cgpa),
        },
        languages: addedLanguages.map((lang) => ({
          language: lang.language,
          proficiency: lang.proficiency,
        })),
      };

      // Call the API service
      const response = await updateCandidateAcademics(academicData);

      if (response.success) {
        // Keep data in localStorage - user might come back to this step
        // Data will only be cleared after final form submission

        toast.success(
          response.message || "Academic credentials updated successfully!",
        );
        navigate("/work-experience");
      } else {
        toast.error(
          response.message || "Failed to update academic credentials",
        );
      }
    } catch (error) {
      console.error("Error submitting academic credentials:", error);
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "An error occurred while updating academic credentials";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FC]">
      <Header />
      <div className="max-w-[1120px] w-full min-w-0 mx-auto py-4 md:py-8 px-4">
        <Stepper currentStep={1} />

        <div className="bg-white rounded-2xl md:rounded-[28px] border border-[#C3C6D5] px-4 py-5 md:px-10 md:py-8">
          <div className="flex items-center gap-3">
            <GraduationCapIcon className="w-[30px] h-[30px] md:w-[34px] md:h-[34px] shrink-0 text-[#012C95]" />
            <h2 className="text-[18px] md:text-[20px] font-semibold text-[#171E21]">
              Academic Credentials
            </h2>
          </div>
          <p className="text-sm text-[#64748B] mt-1 pb-4 border-b border-[#E2E8F0]">
            Add your degree branch details graduation timeline and verified
            grades
          </p>

          {/* School Education */}
          <h3 className={`${sectionHeading} mt-4 md:mt-5`}>School Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-4 md:items-end">
            <Field
              label="10th Standard"
              required
              error={errors.tenthPercentage}
            >
              <CustomSelect
                name="tenthPercentage"
                value={formData.tenthPercentage}
                onChange={handleChange}
                options={PERCENTAGE_RANGES}
                placeholder="Select an option"
                innerLabel="Percentage Range"
                error={errors.tenthPercentage}
              />
            </Field>

            <Field
              label="12th Standard / Diploma"
              required
              error={errors.twelfthPercentage}
            >
              {/* wraps on narrow screens instead of squashing */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 md:gap-8 mt-2 mb-1">
                {TWELFTH_TYPES.map((type) => (
                  <RadioOption
                    key={type}
                    name="twelfthType"
                    value={type}
                    label={type}
                    checked={formData.twelfthType === type}
                    onChange={() => setTwelfthType(type)}
                  />
                ))}
              </div>
              <CustomSelect
                name="twelfthPercentage"
                value={formData.twelfthPercentage}
                onChange={handleChange}
                options={PERCENTAGE_RANGES}
                placeholder="Select an option"
                innerLabel="Percentage Range"
                error={errors.twelfthPercentage}
              />
            </Field>
          </div>

          {/* Higher Education */}
          <h3 className={`${sectionHeading} mt-8 md:mt-9`}>Higher Education</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 md:gap-y-5 mt-4">
            <Field
              label="College / Institute Name"
              required
              error={errors.collegeName}
            >
              <TextField
                name="collegeName"
                value={formData.collegeName}
                onChange={handleChange}
                maxLength={60}
                placeholder="Enter college or institute name"
              />
            </Field>

            <Field
              label="College Location"
              required
              error={errors.collegeLocation}
            >
              <TextField
                name="collegeLocation"
                value={formData.collegeLocation}
                onChange={handleChange}
                maxLength={50}
                placeholder="Enter college location"
                icon={<MapPin className="w-[16px] h-[16px] text-[#64748B]" />}
              />
            </Field>

            <div className="md:col-span-1">
              <CustomSelect
                label="Degree"
                required
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                options={DEGREES}
                placeholder="Select your degree"
                error={errors.degree}
              />
              {formData.degree === "Other" && (
                <div className="mt-2">
                  <TextField
                    name="customDegree"
                    value={formData.customDegree}
                    onChange={handleChange}
                    maxLength={40}
                    placeholder="Specify your degree (e.g. B.Voc)"
                  />
                  {errors.customDegree && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.customDegree}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="md:col-span-1">
              <CustomSelect
                label="Branch / Specialization"
                required
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                options={BRANCHES}
                placeholder="Select your Branch / Specialization"
                error={errors.branch}
              />
              {formData.branch === "Other" && (
                <div className="mt-2">
                  <TextField
                    name="customBranch"
                    value={formData.customBranch}
                    onChange={handleChange}
                    maxLength={40}
                    placeholder="Specify your specialization"
                  />
                  {errors.customBranch && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.customBranch}
                    </p>
                  )}
                </div>
              )}
            </div>

            <Field label="Passing Year" required error={errors.passingYear}>
              <TextField
                name="passingYear"
                value={formData.passingYear}
                onChange={handleChange}
                placeholder="Enter Passing Year"
                inputMode="numeric"
                maxLength={4}
              />
            </Field>

            <Field label="CGPA" required error={errors.cgpa}>
              <TextField
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                placeholder="Enter CGPA (e.g. 8.5)"
                inputMode="decimal"
                maxLength={5}
              />
            </Field>
          </div>

          {/* Languages */}
          <h3 className={`${sectionHeading} mt-8 md:mt-9`}>Languages</h3>
          <p className="text-sm text-[#64748B] mt-1">
            Add the languages you know
          </p>

          {/* Stacked on phones; 4/4/4 from 768px up so the button column has
              room for its fixed 188px width, right-aligned as in the design. */}
          {/* Mobile: two selects share one row, Add Language wraps to its own line.
    From 768px up: all three in a single row, button at its fixed 188px. */}
          <div className="flex flex-wrap md:flex-nowrap items-start md:items-end gap-3 md:gap-6 mt-4">
            <div className="flex-1 min-w-0">
              <CustomSelect
                label="Language"
                required
                name="language"
                value={languageDraft.language}
                onChange={handleDraftChange}
                options={LANGUAGES}
                placeholder="Select language"
              />
              {languageDraft.language === "Other" && (
                <div className="mt-2">
                  <TextField
                    name="customLanguage"
                    value={languageDraft.customLanguage || ""}
                    onChange={handleDraftChange}
                    maxLength={30}
                    placeholder="Specify language"
                  />
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <CustomSelect
                label="Proficiency Level"
                required
                name="proficiency"
                value={languageDraft.proficiency}
                onChange={handleDraftChange}
                options={PROFICIENCY_LEVELS}
                placeholder="Select proficiency"
              />
            </div>
            <div className="basis-full md:basis-auto md:shrink-0">
              <button
                type="button"
                onClick={handleAddLanguage}
                className="w-full md:w-[188px] h-11 md:h-[44px] px-[20px] rounded-[8px] border border-[#0055FF] text-[#0055FF] text-[15px] font-bold bg-white flex items-center justify-center gap-2 hover:bg-[#EEF4FF] transition cursor-pointer whitespace-nowrap"
              >
                <Plus size={18} strokeWidth={2.5} className="shrink-0" />
                <span>Add Language</span>
              </button>
            </div>
          </div>
          {errors.languages && (
            <p className="text-red-500 text-sm mt-2">{errors.languages}</p>
          )}

          <p className="font-semibold text-[12px] leading-[16px] text-[#64748B] mt-5">
            Added Languages
          </p>

          {addedLanguages.length === 0 ? (
            <p className="text-sm text-[#94A3B8] mt-2">
              No languages added yet
            </p>
          ) : (
            <div className="flex flex-wrap gap-2 md:gap-3 mt-2">
              {addedLanguages.map((item) => (
                <LanguageChip
                  key={item.language}
                  item={item}
                  onRemove={() => handleRemoveLanguage(item.language)}
                />
              ))}
            </div>
          )}

          <SaveAndContinue
            onClick={handleSubmit}
            onBack={() => navigate("/personal-info")}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

export default AcademicCredentials;
