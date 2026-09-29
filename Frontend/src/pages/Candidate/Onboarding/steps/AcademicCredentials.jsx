import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, MapPin } from "lucide-react";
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
} from "../../../Candidate/Onboarding/constants/onboarding";

import { updateCandidateAcademics } from "../../../../services/candidate/candidateServices";
import { formDataStorage } from "../../../../utils/helper/storageHelper";

const CURRENT_YEAR = new Date().getFullYear();
const MIN_YEAR = 2000;
const MAX_YEAR = CURRENT_YEAR + 6;

const TWELFTH_TYPES = ["12th Standard", "Diploma"];

const LOCATION_REGEX = /^[a-zA-Z\s,-]+$/;
const ALPHA_TEXT_REGEX = /^[a-zA-Z\s.-]+$/;
const COLLEGE_NAME_REGEX = /^[a-zA-Z\s'.-]+$/;

const inputStyle =
  "w-full h-11 md:h-[40px] mt-1 border border-[#C3C6D5] rounded-lg px-4 text-base md:text-sm " +
  "text-[#31373F] outline-none focus:border-[#012C95]";

const sectionHeading =
  "font-bold text-[17px] md:text-[18px] leading-[26px] md:leading-[28px] text-[#1F2937]";

const FORM_STORAGE_KEY = "academic_credentials_form_data";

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

// ---------- Field Components ----------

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

    {icon && (
      <span className="absolute right-3 bottom-[14px] md:bottom-[12px] pointer-events-none">
        {icon}
      </span>
    )}
  </div>
);

const RadioOption = ({
  name,
  value,
  label,
  checked,
  onChange,
}) => (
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
        className={`w-[22px] h-[22px] rounded-full flex items-center justify-center transition ${
          checked
            ? "bg-[#0B63F6]"
            : "bg-white border-2 border-[#C3C6D5]"
        }`}
      >
        {checked && (
          <span className="w-[8px] h-[8px] rounded-full bg-white" />
        )}
      </span>
    </span>

    <span className="font-medium text-[15px] md:text-[16px] leading-[20px] text-[#565656]">
      {label}
    </span>
  </label>
);

// ---------- Validation ----------

const validateCollegeName = (value) => {
  const trimmed = value.trim();

  if (!trimmed) {
    return "College / Institute Name is required";
  }

  if (!COLLEGE_NAME_REGEX.test(trimmed)) {
    return "College Name cannot contain numbers or special characters";
  }

  if (trimmed.length > 60) {
    return "College Name cannot exceed 60 characters";
  }

  return "";
};

const validateCollegeLocation = (value) => {
  const trimmed = value.trim();

  if (!trimmed) {
    return "College State is required";
  }

  if (!LOCATION_REGEX.test(trimmed)) {
    return "College State cannot contain numbers or special characters";
  }

  if (trimmed.length > 50) {
    return "College State cannot exceed 50 characters";
  }

  return "";
};

const validatePassingYear = (value) => {
  const trimmed = value.trim();

  if (!trimmed) {
    return "Passing Year is required";
  }

  if (trimmed.length !== 4) {
    return "Enter a 4 digit year";
  }

  const year = Number(trimmed);

  if (year < MIN_YEAR || year > MAX_YEAR) {
    return `Enter a year between ${MIN_YEAR} and ${MAX_YEAR}`;
  }

  return "";
};

const assignSelectWithOther = (
  newErrors,
  keys,
  values,
  messages,
) => {
  if (!values.selected) {
    newErrors[keys.select] = messages.required;
    return;
  }

  if (values.selected !== "Other") {
    return;
  }

  const customValue = values.custom.trim();

  if (!customValue) {
    newErrors[keys.custom] = messages.customMissing;
    return;
  }

  if (!ALPHA_TEXT_REGEX.test(customValue)) {
    newErrors[keys.custom] = messages.customInvalid;
  }
};

// ---------- Main Component ----------

function AcademicCredentials() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(() => {
    try {
      const saved = formDataStorage.get(FORM_STORAGE_KEY);

      if (saved) {
        return {
          ...INITIAL_FORM_DATA,
          ...saved,
        };
      }
    } catch (error) {
      console.error(
        "Failed to load academic credentials:",
        error,
      );
    }

    return INITIAL_FORM_DATA;
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Restore saved form data
  useEffect(() => {
    try {
      const saved = formDataStorage.get(FORM_STORAGE_KEY);

      if (saved) {
        setFormData((prev) => ({
          ...prev,
          ...saved,
        }));
      }
    } catch (error) {
      console.error(
        "Failed to restore academic credentials:",
        error,
      );
    }
  }, []);

  // Save form data
  useEffect(() => {
    try {
      formDataStorage.save(FORM_STORAGE_KEY, formData);
    } catch (error) {
      console.error(
        "Failed to save academic credentials:",
        error,
      );
    }
  }, [formData]);

  // ---------- Input Handlers ----------

  const handleChange = (e) => {
    const { name, value } = e.target;

    let nextValue = value;

    switch (name) {
      case "collegeName":
        nextValue = value
          .replace(/[^a-zA-Z\s'.-]/g, "")
          .slice(0, 60);
        break;

      case "collegeLocation":
        nextValue = value
          .replace(/[^a-zA-Z\s,-]/g, "")
          .slice(0, 50);
        break;

      case "customDegree":
        nextValue = value
          .replace(/[^a-zA-Z\s.-]/g, "")
          .slice(0, 40);
        break;

      case "customBranch":
        nextValue = value
          .replace(/[^a-zA-Z\s.-]/g, "")
          .slice(0, 40);
        break;

      case "passingYear":
        nextValue = value
          .replace(/\D/g, "")
          .slice(0, 4);
        break;

      default:
        nextValue = value;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const setTwelfthType = (type) => {
    setFormData((prev) => ({
      ...prev,
      twelfthType: type,
    }));

    setErrors((prev) => ({
      ...prev,
      twelfthPercentage: "",
    }));
  };

  // ---------- Validation ----------

  const validateForm = () => {
    const f = formData;
    const newErrors = {};

    if (!f.tenthPercentage) {
      newErrors.tenthPercentage =
        "10th percentage range is required";
    }

    if (!f.twelfthPercentage) {
      newErrors.twelfthPercentage =
        `${f.twelfthType} percentage range is required`;
    }

    const collegeNameError = validateCollegeName(
      f.collegeName,
    );

    if (collegeNameError) {
      newErrors.collegeName = collegeNameError;
    }

    const collegeLocationError =
      validateCollegeLocation(f.collegeLocation);

    if (collegeLocationError) {
      newErrors.collegeLocation = collegeLocationError;
    }

    assignSelectWithOther(
      newErrors,
      {
        select: "degree",
        custom: "customDegree",
      },
      {
        selected: f.degree,
        custom: f.customDegree,
      },
      {
        required: "Degree is required",
        customMissing: "Please specify your degree",
        customInvalid:
          "Degree must contain only letters",
      },
    );

    assignSelectWithOther(
      newErrors,
      {
        select: "branch",
        custom: "customBranch",
      },
      {
        selected: f.branch,
        custom: f.customBranch,
      },
      {
        required:
          "Branch / Specialization is required",
        customMissing:
          "Please specify your specialization",
        customInvalid:
          "Specialization must contain only letters",
      },
    );

    const passingYearError = validatePassingYear(
      f.passingYear,
    );

    if (passingYearError) {
      newErrors.passingYear = passingYearError;
    }

    /*
      CGPA is currently removed from UI,
      so don't validate it here.
    */

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ---------- Submit ----------

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);

      const academicData = {
        schoolEducation: {
          tenth: {
            percentageRange:
              formData.tenthPercentage,
          },

          twelfthOrDiploma: {
            type: formData.twelfthType,
            percentageRange:
              formData.twelfthPercentage,
          },
        },

        higherEducation: {
          collegeName:
            formData.collegeName.trim(),

          collegeLocation:
            formData.collegeLocation.trim(),

          degree:
            formData.degree === "Other"
              ? formData.customDegree.trim()
              : formData.degree,

          branch:
            formData.branch === "Other"
              ? formData.customBranch.trim()
              : formData.branch,

          passingYear: Number(
            formData.passingYear,
          ),
        },
      };

      const response =
        await updateCandidateAcademics(
          academicData,
        );

      if (response?.success) {
        toast.success(
          response.message ||
            "Academic credentials updated successfully!",
        );

        navigate("/work-experience");
      } else {
        toast.error(
          response?.message ||
            "Failed to update academic credentials",
        );
      }
    } catch (error) {
      console.error(
        "Error submitting academic credentials:",
        error,
      );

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

          {/* Header */}
          <div className="flex items-center gap-3">
            <GraduationCapIcon
              className="w-[30px] h-[30px] md:w-[34px] md:h-[34px] shrink-0 text-[#012C95]"
            />

            <h2 className="text-[18px] md:text-[20px] font-semibold text-[#171E21]">
              Academic Credentials
            </h2>
          </div>

          <p className="text-sm text-[#64748B] mt-1 pb-4 border-b border-[#E2E8F0]">
            Add your degree, branch details, graduation
            timeline and verified grades
          </p>

          {/* ================= SCHOOL EDUCATION ================= */}

          <h3
            className={`${sectionHeading} mt-4 md:mt-5`}
          >
            School Education
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-4 md:items-end">

            {/* 10th */}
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

            {/* 12th / Diploma */}
            <Field
              label="12th Standard / Diploma"
              required
              error={errors.twelfthPercentage}
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 md:gap-8 mt-2 mb-1">
                {TWELFTH_TYPES.map((type) => (
                  <RadioOption
                    key={type}
                    name="twelfthType"
                    value={type}
                    label={type}
                    checked={
                      formData.twelfthType === type
                    }
                    onChange={() =>
                      setTwelfthType(type)
                    }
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

          {/* ================= HIGHER EDUCATION ================= */}

          <h3
            className={`${sectionHeading} mt-8 md:mt-9`}
          >
            Higher Education
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 md:gap-y-5 mt-4">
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

            {/* Branch */}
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
            {/* College Name */}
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

            {/* College State */}
            <Field
              label="College State"
              required
              error={errors.collegeLocation}
            >
              <TextField
                name="collegeLocation"
                value={formData.collegeLocation}
                onChange={handleChange}
                maxLength={50}
                placeholder="Enter college state"
                icon={
                  <MapPin className="w-[16px] h-[16px] text-[#64748B]" />
                }
              />
            </Field>

            {/* Degree */}
            {/* <div className="md:col-span-1">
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

            {/* Branch */}
            {/* <div className="md:col-span-1">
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
            </div> */} 

            {/* Passing Year */}
            <Field
              label="Passing Year"
              required
              error={errors.passingYear}
            >
              <TextField
                name="passingYear"
                value={formData.passingYear}
                onChange={handleChange}
                placeholder="Enter Passing Year"
                inputMode="numeric"
                maxLength={4}
              />
            </Field>
          </div>

          {/* ================= SAVE ================= */}

          <SaveAndContinue
            onClick={handleSubmit}
            onBack={() =>
              navigate("/personal-info")
            }
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

export default AcademicCredentials;
