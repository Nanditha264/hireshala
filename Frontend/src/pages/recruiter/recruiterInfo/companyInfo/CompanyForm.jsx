import { useCallback, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { FileText, Calendar, ArrowRight, Loader2 } from "lucide-react";
import { FaLinkedin, FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

import InputField from "./components/InputField";
import SocialField from "./components/SocialField";
import LogoUploadField from "./components/LogoUploadField";
import {
  EMAIL_REGEX,
  PHONE_REGEX,
  INPUT_CLASS,
  LABEL_CLASS,
  ERROR_CLASS,
  SUBMIT_BUTTON_STYLE,
} from "../formConstants";
import {
  companyInfo,
  companyLogoUpload,
} from "../../../../services/recuriter/recruiter-profile";

const required = (label) => ({ required: `${label} is required` });

// Helper function to create API payload from form data
const createApiPayload = (data) => {
  const payload = {
    organizationName: data.organizationName,
    industry: data.industry || "Technology",
    officialEmail: data.officeEmail,
    companyDescription: data.companyDescription,
    contactNumber: data.contactNo,
    location: data.location,
    linkedin: data.linkedin || "",
    instagram: data.instagram || "",
    twitter: data.twitter || "",
    facebook: data.facebook || "",
    website: data.websiteUrl || "",
    registrationDate: data.registrationDate,
  };

  // Remove empty optional fields
  const optionalFields = [
    "linkedin",
    "instagram",
    "twitter",
    "facebook",
    "website",
  ];
  optionalFields.forEach((key) => {
    if (payload[key] === "") {
      delete payload[key];
    }
  });

  return payload;
};

// Helper function to handle logo upload
const uploadCompanyLogo = async (companyId, logoFile) => {
  if (!logoFile || !(logoFile instanceof File) || !companyId) {
    return { success: true, skipped: true };
  }

  try {
    const logoResponse = await companyLogoUpload(companyId, logoFile);

    if (logoResponse && logoResponse.success) {
      console.info("Company logo uploaded successfully");
      return { success: true };
    } else {
      console.error(
        "Logo upload failed:",
        logoResponse?.error || "Unknown error",
      );
      return {
        success: false,
        message:
          "Company created but logo upload failed. You can upload it later.",
      };
    }
  } catch (error) {
    console.error(
      "Logo upload error:",
      error instanceof Error ? error.message : String(error),
    );
    return {
      success: false,
      message:
        "Company created but logo upload encountered an error. You can upload it later.",
    };
  }
};

// Helper function to save data to localStorage
const saveToLocalStorage = (data) => {
  try {
    const dataToSave = {
      organizationName: data.organizationName,
      officeEmail: data.officeEmail,
      companyLogo: data.companyLogo,
      companyDescription: data.companyDescription,
      contactNo: data.contactNo,
      location: data.location,
      linkedin: data.linkedin || "",
      instagram: data.instagram || "",
      twitter: data.twitter || "",
      facebook: data.facebook || "",
      websiteUrl: data.websiteUrl,
      registrationDate: data.registrationDate,
    };
    localStorage.setItem("companyInfoData", JSON.stringify(dataToSave));
  } catch (error) {
    console.error(
      "Failed to save to localStorage:",
      error instanceof Error ? error.message : String(error),
    );
  }
};

// Helper function to extract company ID from response
const extractCompanyId = (response) => {
  return (
    response.data?.id ||
    response.data?._id ||
    response.data?.data?.id ||
    response.data?.data?._id
  );
};

const CompanyForm = ({ onSubmitSuccess, onCancel }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched" });

  const [isApiSubmitting, setIsApiSubmitting] = useState(false);

  // Load data from localStorage or API on component mount
  useEffect(() => {
    const loadCompanyData = async () => {
      // First check localStorage
      const cachedData = localStorage.getItem("companyInfoData");
      if (cachedData) {
        try {
          const companyData = JSON.parse(cachedData);
          console.log("Loading company data from localStorage:", companyData);

          // Set all form fields from localStorage
          Object.keys(companyData).forEach((key) => {
            let value = companyData[key];

            // Convert date format if it's the registrationDate field
            if (key === "registrationDate" && value) {
              // If date is in DD-MM-YYYY format, convert to YYYY-MM-DD for date input
              if (value.includes("-") && value.length === 10) {
                const parts = value.split("-");
                if (parts.length === 3 && parts[0].length === 2) {
                  // DD-MM-YYYY -> YYYY-MM-DD
                  value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                }
              }
            }

            setValue(key, value);
          });
          console.log("Company data loaded from localStorage");
        } catch (error) {
          console.error("Failed to load company data from localStorage:", error);
        }
      } else {
        // No cached data - fetch from API
        console.log("No cached company data, fetching from API...");
        try {
          // Import the fetch function dynamically to avoid circular imports
          const { default: PrivateApi } = await import("../../../../utils/privateApi");
          
          const response = await PrivateApi.get("/companies");
          console.log("Companies API response:", response.data);
          
          if (response.data?.data) {
            const apiData = response.data.data;
            console.log("Raw API data:", apiData);
            
            // Map API response to form fields with exact field names from your response
            const formData = {
              organizationName: apiData.organizationName || "",
              officeEmail: apiData.officialEmail || "",
              companyDescription: apiData.companyDescription || "",
              contactNo: apiData.contactNumber || "",
              location: apiData.location || "",
              linkedin: apiData.linkedin || "",
              instagram: apiData.instagram || "",
              twitter: apiData.twitter || "",
              facebook: apiData.facebook || "",
              websiteUrl: apiData.website || "",
              registrationDate: apiData.registrationDate || "",
            };
            
            console.log("Mapped form data:", formData);
            
            // Set form values
            Object.keys(formData).forEach((key) => {
              let value = formData[key];
              
              // Convert ISO date to YYYY-MM-DD format for date input
              if (key === "registrationDate" && value) {
                try {
                  // Handle ISO date format (2026-09-29T00:00:00.000Z)
                  if (value.includes("T")) {
                    value = value.split("T")[0]; // Extract YYYY-MM-DD part
                  }
                  // Handle DD-MM-YYYY format
                  else if (value.includes("-") && value.length === 10) {
                    const parts = value.split("-");
                    if (parts.length === 3 && parts[0].length === 2) {
                      value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                    }
                  }
                } catch (err) {
                  console.error("Date conversion error:", err);
                }
              }
              
              console.log(`Setting field "${key}" with value:`, value);
              setValue(key, value, {
                shouldValidate: false,
                shouldDirty: false,
                shouldTouch: false,
              });
            });
            
            // Save to localStorage for future use (but don't persist to backend)
            localStorage.setItem("companyInfoData", JSON.stringify(formData));
            console.log("✅ Company data saved to localStorage for form pre-fill only");
          } else {
            console.log("No company data found in API response");
          }
        } catch (error) {
          console.error("Error fetching company data from API:", error);
          console.log("Error details:", error.response?.data || error.message);
          // Don't show error to user - they may not have created company yet
        }
      }
    };

    loadCompanyData();
  }, [setValue]);

  const handleContactInput = useCallback((event) => {
    event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
  }, []);

  const submitForm = useCallback(
    async (data) => {
      setIsApiSubmitting(true);
      try {
        const apiPayload = createApiPayload(data);
        const response = await companyInfo(apiPayload);

        if (!response || response.success === undefined) {
          throw new Error("Invalid response from server");
        }

        if (!response.success) {
          const errorMessage =
            response.error?.message ||
            response.error ||
            "Failed to save company information. Please try again.";
          alert(errorMessage);
          return;
        }

        const companyId = extractCompanyId(response);

        if (!companyId) {
          console.warn(
            "No company ID returned from API. Logo upload will be skipped.",
          );
        }

        // Upload company logo
        const logoResult = await uploadCompanyLogo(companyId, data.companyLogo);
        if (!logoResult.success && logoResult.message) {
          alert(logoResult.message);
        }

        // Save to localStorage
        saveToLocalStorage(data);

        // Call parent success handler
        if (onSubmitSuccess) {
          onSubmitSuccess(data);
        }
      } catch (error) {
        console.error(
          "Submission error:",
          error instanceof Error ? error.message : String(error),
        );
        alert("An unexpected error occurred. Please try again.");
      } finally {
        setIsApiSubmitting(false);
      }
    },
    [onSubmitSuccess],
  );

  const fieldProps = { register, errors };

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
      className="space-y-4 sm:space-y-6"
    >
      {/* Header */}
      <div>
        <h2 className="text-[20px] sm:text-[24px] font-bold text-[#0B2A6B]">
          Register Your Company
        </h2>
        <p className="mt-1 text-[13px] sm:text-[14px] text-[#64748B]">
          Let's verify your organization before posting opportunities to
          thousands of students.
        </p>
      </div>

      {/* Organization Name & Official E-Mail */}
      <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-3.5 sm:gap-y-4">
        <InputField
          {...fieldProps}
          id="organizationName"
          label="Organization Name"
          placeholder="Acme Technologies Pvt.Ltd"
          rules={required("Organization Name")}
        />

        <InputField
          {...fieldProps}
          id="officeEmail"
          label="Official E-Mail"
          type="email"
          placeholder="Careers@acme.com"
          rules={{
            ...required("Official E-Mail"),
            pattern: {
              value: EMAIL_REGEX,
              message: "Enter valid official email",
            },
          }}
        />
      </div>

      {/* Company Logo Upload */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-3.5 sm:gap-y-4">
        <LogoUploadField
          register={register}
          errors={errors}
          setValue={setValue}
          watch={watch}
        />
      </div>

      {/* Company Description */}
      <div className="flex flex-col">
        <label htmlFor="companyDescription" className={LABEL_CLASS}>
          Company Description <span className="text-red-500">*</span>
        </label>
        <div className="relative flex items-start">
          <FileText
            size={17}
            className="absolute left-2.5 sm:left-3.5 top-3 text-[#94A3B8] pointer-events-none"
            aria-hidden="true"
          />
          <textarea
            id="companyDescription"
            rows={3}
            placeholder="Acme builds AI-powered developer tools used by 200,000+ engineers worldwide."
            aria-invalid={Boolean(errors.companyDescription)}
            className={`${INPUT_CLASS} h-auto pl-9 sm:pl-10 pr-2.5 sm:pr-3.5 py-2.5 sm:py-3 resize-none ${
              errors.companyDescription ? "border-red-500" : "border-[#D0D5DD]"
            }`}
            {...register("companyDescription", {
              required: "Company Description is required",
              minLength: {
                value: 20,
                message: "Description should be at least 20 characters",
              },
              maxLength: {
                value: 1000,
                message: "Description cannot exceed 1000 characters",
              },
            })}
          />
        </div>
        {errors.companyDescription && (
          <span className={ERROR_CLASS} role="alert">
            {errors.companyDescription.message}
          </span>
        )}
      </div>

      {/* Contact Number & Location */}
      <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-3.5 sm:gap-y-4">
        {/* Contact Number with prefilled +91 prefix */}
        <div className="flex flex-col">
          <label htmlFor="contactNo" className={LABEL_CLASS}>
            Contact Number <span className="text-red-500">*</span>
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-2.5 sm:left-3.5 text-[#475467] font-semibold text-[12px] sm:text-[14px] pointer-events-none select-none">
              +91
            </span>
            <input
              id="contactNo"
              type="tel"
              placeholder="9876543210"
              maxLength={10}
              onInput={handleContactInput}
              aria-invalid={Boolean(errors.contactNo)}
              className={`${INPUT_CLASS} pl-10 sm:pl-12 pr-2.5 sm:pr-3.5 ${
                errors.contactNo ? "border-red-500" : "border-[#D0D5DD]"
              }`}
              {...register("contactNo", {
                ...required("Contact Number"),
                pattern: {
                  value: PHONE_REGEX,
                  message: "Contact number must be exactly 10 digits",
                },
              })}
            />
          </div>
          {errors.contactNo && (
            <span className={ERROR_CLASS} role="alert">
              {errors.contactNo.message}
            </span>
          )}
        </div>

        <InputField
          {...fieldProps}
          id="location"
          label="Location"
          placeholder="Location"
          rules={required("Location")}
        />
      </div>

      {/* Social Media Handles */}
      <div>
        <p className="text-[12px] sm:text-[13px] font-semibold text-[#334155] mb-2 block">
          Social Media Handles
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-3 sm:gap-y-4">
          <SocialField
            id="linkedin"
            icon={FaLinkedin}
            placeholder="linkedin.com/company/acmep-tech"
            register={register}
            rules={required("LinkedIn URL")}
            required
            hasError={Boolean(errors.linkedin)}
            watch={watch}
          />
          <SocialField
            id="instagram"
            icon={FaInstagram}
            placeholder="instagram.com/acme_tech"
            register={register}
            watch={watch}
          />
          <SocialField
            id="twitter"
            icon={FaTwitter}
            placeholder="twitter.com/acmeTech"
            register={register}
            watch={watch}
          />
          <SocialField
            id="facebook"
            icon={FaFacebook}
            placeholder="facebook.com/acmeTech"
            register={register}
            watch={watch}
          />
        </div>
        {errors.linkedin && (
          <span className={ERROR_CLASS} role="alert">
            {errors.linkedin.message}
          </span>
        )}
      </div>

      {/* Website Link & Company Registration Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-3.5 sm:gap-y-4 items-start">
        <InputField
          {...fieldProps}
          id="websiteUrl"
          label="Website Link"
          placeholder="https://acme.com"
          rules={required("Website Link")}
        />

        <div className="flex flex-col">
          <label htmlFor="registrationDate" className={LABEL_CLASS}>
            Company Registration Date <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <input
              id="registrationDate"
              type="date"
              min={new Date().toISOString().split("T")[0]}
              onClick={(e) => e.currentTarget.showPicker?.()}
              className={`${INPUT_CLASS} pr-9 sm:pr-10 cursor-pointer ${errors.registrationDate ? "border-red-500" : "border-[#D0D5DD]"}`}
              {...register("registrationDate", required("Registration Date"))}
            />
            <Calendar
              size={17}
              className="absolute right-2.5 sm:right-3.5 top-3 text-[#94A3B8] pointer-events-none"
              aria-hidden="true"
            />
          </div>

          {errors.registrationDate && (
            <span className={ERROR_CLASS} role="alert">
              {errors.registrationDate.message}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 sm:pt-6 flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isApiSubmitting}
          className={`flex-1 sm:flex-initial h-[46px] sm:h-[48px] px-6 sm:px-8 rounded-[10px] border border-[#0D5BEB] bg-white text-[#0D5BEB] font-semibold text-[14px] sm:text-[16px] hover:bg-blue-50 transition ${
            isApiSubmitting ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting || isApiSubmitting}
          style={
            !(isSubmitting || isApiSubmitting) ? SUBMIT_BUTTON_STYLE : undefined
          }
          className={`flex-1 sm:flex-initial h-[46px] sm:h-[48px] px-5 sm:px-6 rounded-[10px] text-white font-semibold text-[14px] sm:text-[16px] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
            isSubmitting || isApiSubmitting
              ? "bg-[#CBD5E1] text-[#94A3B8] cursor-not-allowed"
              : "hover:brightness-110 active:scale-[0.99]"
          }`}
        >
          {isApiSubmitting ? (
            <>
              <Loader2 size={18} className="animate-spin shrink-0" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <span>Save & Continue</span>
              <ArrowRight size={18} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default CompanyForm;
