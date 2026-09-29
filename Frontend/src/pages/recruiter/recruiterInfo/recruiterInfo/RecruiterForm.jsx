import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, Phone, Globe, Calendar, ArrowRight, Loader2 } from "lucide-react";
import { recruiterProfileInfo } from "../../../../services/recuriter/recruiter-profile";

import {
  EMAIL_REGEX,
  PHONE_REGEX,
  INPUT_CLASS as INPUT_BASE_CLASSES,
  LABEL_CLASS as LABEL_CLASSES,
  ERROR_CLASS as ERROR_CLASSES,
  SUBMIT_BUTTON_STYLE,
} from "../formConstants";

const NAME_REGEX = /^[a-zA-Z\s]+$/;
const LINKEDIN_REGEX = /^https?:\/\/(?:www\.)?linkedin\.com\/.+/i;

const FIELD_ERROR_MESSAGES = {
  required: (label) => `${label} is required`,
  name: (label) => `Numbers are not allowed in ${label}`,
  email: "Enter a valid email",
  companyEmail: "Enter valid company email",
  phone: "Contact number must be exactly 10 digits",
  whatsapp: "Whatsapp number must be exactly 10 digits",
  linkedin: "Enter valid LinkedIn URL",
};

const FORM_FIELDS = [
  {
    name: "firstName",
    label: "First Name",
    placeholder: "e.g. Ayush",
    type: "text",
    pattern: NAME_REGEX,
    patternMsg: FIELD_ERROR_MESSAGES.name("First Name"),
    isName: true,
    colSpan: "col-span-1",
  },
  {
    name: "lastName",
    label: "Last Name",
    placeholder: "e.g. Yadav",
    type: "text",
    pattern: NAME_REGEX,
    patternMsg: FIELD_ERROR_MESSAGES.name("Last Name"),
    isName: true,
    colSpan: "col-span-1",
  },
  {
    name: "personalEmail",
    label: "Personal Email ID",
    placeholder: "e.g. ayushyadav0101@gmail.com",
    type: "email",
    icon: Mail,
    colSpan: "col-span-2",
    pattern: EMAIL_REGEX,
    patternMsg: FIELD_ERROR_MESSAGES.email,
  },
  {
    name: "contactNo",
    label: "Contact No.",
    placeholder: "9227196678",
    type: "tel",
    icon: Phone,
    maxLength: 10,
    pattern: PHONE_REGEX,
    patternMsg: FIELD_ERROR_MESSAGES.phone,
    isPhone: true,
    colSpan: "col-span-1",
  },
  {
    name: "whatsappNo",
    label: "Whatsapp No.",
    placeholder: "9227196678",
    type: "tel",
    icon: Phone,
    maxLength: 10,
    pattern: PHONE_REGEX,
    patternMsg: FIELD_ERROR_MESSAGES.whatsapp,
    isPhone: true,
    hasCheckboxBelow: true,
    colSpan: "col-span-1",
  },
  {
    name: "linkedInUrl",
    label: "LinkedIn URL",
    placeholder: "linkedin.com/in/ayush",
    type: "url",
    icon: Globe,
    colSpan: "col-span-2",
    pattern: LINKEDIN_REGEX,
    patternMsg: FIELD_ERROR_MESSAGES.linkedin,
  },
  {
    name: "companyName",
    label: "Company Name",
    placeholder: "Acme Technologies Pvt Ltd",
    type: "text",
    colSpan: "col-span-1",
  },
  {
    name: "companyEmail",
    label: "Company Email ID",
    placeholder: "ayush.yadav@acme.com",
    type: "email",
    icon: Mail,
    pattern: EMAIL_REGEX,
    patternMsg: FIELD_ERROR_MESSAGES.companyEmail,
    colSpan: "col-span-1",
  },
  {
    name: "designation",
    label: "Designation",
    placeholder: "e.g. Senior Manager",
    type: "text",
    colSpan: "col-span-1",
  },
  {
    name: "employeeId",
    label: "Employee ID",
    placeholder: "196765",
    type: "text",
    colSpan: "col-span-1",
  },
  {
    name: "joiningDate",
    label: "Joining Date",
    placeholder: "15-05-2020",
    type: "date",
    icon: Calendar,
    isRightIcon: true,
    colSpan: "col-span-2",
  },
];

const getInputClasses = (hasError, hasLeftIcon, hasRightIcon, isDate) =>
  [
    INPUT_BASE_CLASSES,
    hasError ? "border-red-500 focus:ring-red-500" : "border-[#D0D5DD]",
    hasLeftIcon && "pl-9 sm:pl-10",
    hasRightIcon && "pr-9 sm:pr-10",
    isDate && "cursor-pointer",
  ]
    .filter(Boolean)
    .join(" ");

const sanitizePhoneNumber = (value, maxLength) =>
  value.replace(/\D/g, "").slice(0, maxLength);

const sanitizeName = (value) => value.replace(/\d/g, "");

const getValidationRules = (field) => ({
  required: FIELD_ERROR_MESSAGES.required(field.label),
  ...(field.pattern && {
    pattern: {
      value: field.pattern,
      message: field.patternMsg,
    },
  }),
  ...(field.maxLength && {
    maxLength: {
      value: field.maxLength,
      message: `Maximum ${field.maxLength} digits allowed`,
    },
  }),
});

const RecruiterForm = ({ onSubmitSuccess }) => {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched" });

  const [isApiSubmitting, setIsApiSubmitting] = useState(false);

  const sameAsContact = watch("sameAsContact");
  const contactNo = watch("contactNo");

  // Load data from localStorage on component mount
  useEffect(() => {
    const loadRecruiterData = async () => {
      // First check localStorage
      const cachedData = localStorage.getItem("recruiterProfileData");
      if (cachedData) {
        try {
          const recruiterData = JSON.parse(cachedData);
          console.log("Loading recruiter data from localStorage:", recruiterData);

          // Set all form fields from localStorage with proper formatting
          Object.keys(recruiterData).forEach((key) => {
            let value = recruiterData[key];

            // Convert date format if it's the joiningDate field
            if (key === "joiningDate" && value) {
              // If date is in DD-MM-YYYY or YYYY-MM-DD format
              if (value.includes("-") && value.length === 10) {
                const parts = value.split("-");
                if (parts.length === 3) {
                  if (parts[0].length === 2) {
                    // DD-MM-YYYY -> YYYY-MM-DD
                    value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                  }
                  // else: Already in YYYY-MM-DD format, no change needed
                }
              }
            }

            console.log(`Setting field ${key}:`, value);
            setValue(key, value, {
              shouldValidate: false,
              shouldDirty: true,
              shouldTouch: false,
            });
          });

          console.log("All recruiter fields loaded from localStorage");
        } catch (error) {
          console.error(
            "Failed to load recruiter data from localStorage:",
            error,
          );
        }
      } else {
        // No cached data - fetch from API
        console.log("No cached recruiter data, fetching from API...");
        try {
          // Import the fetch function dynamically to avoid circular imports
          const { default: PrivateApi } = await import("../../../../utils/privateApi");
          
          const response = await PrivateApi.get("/recruiter/profile");
          
          if (response.data?.data) {
            const apiData = response.data.data;
            console.log("Fetched recruiter profile from API:", apiData);
            
            // Map API response to form fields (only fields that exist in form)
            const formData = {
              firstName: apiData.firstName || "",
              lastName: apiData.lastName || "",
              personalEmail: apiData.personalEmail || "",
              contactNo: apiData.contactNumber || "",
              whatsappNo: apiData.whatsappNumber || "",
              linkedInUrl: apiData.linkedinUrl || "",
              companyName: apiData.companyName || "",
              companyEmail: apiData.email || apiData.corporateEmail || "",
              designation: apiData.designation || "",
              employeeId: apiData.employeeId || "",
              joiningDate: apiData.joiningDate || "",
            };
            
            // Set form values
            Object.keys(formData).forEach((key) => {
              if (formData[key]) {
                setValue(key, formData[key], {
                  shouldValidate: false,
                  shouldDirty: false,
                  shouldTouch: false,
                });
              }
            });
            
            // Save to localStorage for future use (but don't persist to backend)
            localStorage.setItem("recruiterProfileData", JSON.stringify(formData));
            console.log("Recruiter data saved to localStorage for form pre-fill only");
          }
        } catch (error) {
          console.log("Could not fetch recruiter profile from API (user may not have profile yet):", error.message);
          // Don't show error to user - they may not have filled the form yet
        }
      }
    };

    loadRecruiterData();
  }, [setValue]);

  useEffect(() => {
    if (sameAsContact && contactNo) {
      setValue("whatsappNo", contactNo, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }, [sameAsContact, contactNo, setValue]);

  const handleNameInput = useCallback(
    (event, field) => {
      const value = event.target.value;
      const sanitized = sanitizeName(value);

      if (value === sanitized) return;

      event.target.value = sanitized;
      setError(field.name, {
        type: "manual",
        message: FIELD_ERROR_MESSAGES.name(field.label),
      });
    },
    [setError],
  );

  const handlePhoneInput = useCallback((event, field) => {
    if (!field.maxLength) return;

    event.target.value = sanitizePhoneNumber(
      event.target.value,
      field.maxLength,
    );
  }, []);

  const handleInputEvent = useCallback(
    (event, field) => {
      if (field.isName) {
        handleNameInput(event, field);
      } else if (field.isPhone) {
        handlePhoneInput(event, field);
      }
    },
    [handleNameInput, handlePhoneInput],
  );

  const onSubmit = async (data) => {
    setIsApiSubmitting(true);
    try {
      // Map form data to match backend API expectations
      const apiPayload = {
        personalEmail: data.personalEmail,
        contactNumber: data.contactNo, // Map contactNo to contactNumber
        whatsappNumber: data.whatsappNo, // Map whatsappNo to whatsappNumber
        linkedinUrl: data.linkedInUrl,
        designation: data.designation,
        employeeId: data.employeeId,
        joiningDate: data.joiningDate,
      };

      // Call the API handler with mapped data
      const response = await recruiterProfileInfo(apiPayload);

      if (response.success) {
        // Save original form data to localStorage (includes all fields for UI purposes)
        try {
          localStorage.setItem("recruiterProfileData", JSON.stringify(data));
          console.log("Recruiter profile saved to localStorage");
        } catch (storageError) {
          console.error("Failed to save to localStorage:", storageError);
        }

        // Call parent success handler with original form data
        onSubmitSuccess?.(data);
      } else {
        // Handle API error
        console.error("API Error:", response.error);
        const errorMessage =
          response.error?.message ||
          response.error ||
          "Failed to save recruiter information. Please try again.";
        alert(errorMessage);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setIsApiSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
      {/* Heading */}
      <div>
        <h2 className="text-[20px] sm:text-[24px] font-semibold text-[#0F172A]">
          Recruiter details
        </h2>

        <p className="mt-1 text-[13px] sm:text-[14px] text-[#64748B]">
          Tell us a bit about yourself and your organization to get started.
        </p>
      </div>

      {/* Fields Grid */}
      <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-3.5 sm:gap-y-4">
        {FORM_FIELDS.map((field) => {
          const LeftIcon = !field.isRightIcon ? field.icon : null;
          const RightIcon = field.isRightIcon ? field.icon : null;
          const hasError = Boolean(errors[field.name]);
          const isDateField = field.type === "date";

          return (
            <div
              key={field.name}
              className={`flex flex-col ${field.colSpan || "col-span-1"}`}
            >
              <label htmlFor={field.name} className={LABEL_CLASSES}>
                {field.label}

                {field.required !== false && (
                  <span className="text-red-500 ml-0.5" aria-hidden="true">
                    *
                  </span>
                )}
              </label>

              <div className="relative flex items-center">
                {LeftIcon && (
                  <div className="absolute left-2.5 sm:left-3.5 pointer-events-none text-[#94A3B8]">
                    <LeftIcon size={17} aria-hidden="true" />
                  </div>
                )}

                <input
                  id={field.name}
                  type={field.type}
                  min={
                    isDateField
                      ? new Date().toISOString().split("T")[0]
                      : undefined
                  }
                  onClick={
                    isDateField
                      ? (e) => e.currentTarget.showPicker?.()
                      : undefined
                  }
                  placeholder={field.placeholder}
                  maxLength={field.maxLength}
                  aria-invalid={hasError}
                  aria-describedby={
                    hasError ? `${field.name}-error` : undefined
                  }
                  className={getInputClasses(
                    hasError,
                    Boolean(LeftIcon),
                    Boolean(RightIcon),
                    isDateField,
                  )}
                  onInput={(event) => handleInputEvent(event, field)}
                  {...register(field.name, getValidationRules(field))}
                />

                {RightIcon && (
                  <div className="absolute right-2.5 sm:right-3.5 pointer-events-none text-[#94A3B8]">
                    <RightIcon size={17} aria-hidden="true" />
                  </div>
                )}
              </div>

              {hasError && (
                <span
                  id={`${field.name}-error`}
                  className={ERROR_CLASSES}
                  role="alert"
                >
                  {errors[field.name]?.message}
                </span>
              )}

              {field.hasCheckboxBelow && (
                <label className="flex items-center gap-1.5 sm:gap-2 mt-1.5 sm:mt-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded border-[#D0D5DD] text-[#0D5BEB] focus:ring-[#0D5BEB] cursor-pointer"
                    {...register("sameAsContact")}
                  />

                  <span className="text-[11px] sm:text-[12px] font-medium text-[#64748B] whitespace-nowrap">
                    Same as Contact Number
                  </span>
                </label>
              )}
            </div>
          );
        })}
      </div>

      {/* Save & Continue */}
      <div className="pt-4 sm:pt-6 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting || isApiSubmitting}
          style={
            isSubmitting || isApiSubmitting ? undefined : SUBMIT_BUTTON_STYLE
          }
          className={`w-full sm:w-[220px] h-[48px] sm:h-[53px] rounded-[10px] flex items-center justify-center gap-2 text-[15px] sm:text-[18px] font-semibold transition-all ${
            isSubmitting || isApiSubmitting
              ? "bg-[#CBD5E1] text-[#94A3B8] cursor-not-allowed"
              : "text-white hover:brightness-110 active:scale-[0.99] cursor-pointer shadow-md"
          }`}
        >
          {isApiSubmitting ? (
            <>
              <Loader2 size={20} className="animate-spin shrink-0" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <span>Save & Continue</span>
              <ArrowRight size={20} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default RecruiterForm;
