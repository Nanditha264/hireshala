import { useCallback, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Check, Info, Loader2 } from "lucide-react";

import {
  EMAIL_REGEX,
  PHONE_REGEX,
  ERROR_CLASS as ERROR_CLASSES,
} from "../formConstants";
import { companyInfo } from "../../../../services/recuriter/recruiter-profile";

const sanitizePhoneNumber = (value, maxLength = 10) =>
  value.replace(/\D/g, "").slice(0, maxLength);

const FIELD_ERROR_MESSAGES = {
  required: (label) => `${label} is required`,
  email: "Enter a valid official email",
  phone: "Contact number must be exactly 10 digits",
  whatsapp: "Whatsapp number must be exactly 10 digits",
};

const CompanyForm = ({ onSubmitSuccess, onCancel }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ mode: "onTouched" });

  const [isApiSubmitting, setIsApiSubmitting] = useState(false);

  // Load existing data from localStorage or API
  useEffect(() => {
    const loadCompanyData = async () => {
      const cachedData = localStorage.getItem("companyInfoData");
      if (cachedData) {
        try {
          const companyData = JSON.parse(cachedData);
          Object.keys(companyData).forEach((key) => {
            setValue(key, companyData[key], {
              shouldValidate: false,
              shouldDirty: true,
              shouldTouch: false,
            });
          });
        } catch (error) {
          console.error("Failed to load company data from localStorage:", error);
        }
      } else {
        try {
          const { default: PrivateApi } = await import(
            "../../../../utils/privateApi"
          );
          let response = await PrivateApi.get("/company-info");

          const rawData = response.data?.data;
          if (rawData && !Array.isArray(rawData)) {
            const apiData = rawData.company || rawData;
            const formData = {
              organizationName:
                apiData.organizationName || apiData.companyName || "",
              officeEmail:
                apiData.officialEmail || apiData.officeEmail || apiData.email || "",
              contactNo:
                apiData.contactNumber || apiData.contactNo || "",
              whatsappNo:
                apiData.whatsappNumber || apiData.whatsappNo || "",
              linkedin: apiData.linkedin || "",
              instagram: apiData.instagram || "",
              websiteUrl: apiData.website || apiData.websiteUrl || "",
              registrationNumber: apiData.registrationNumber || "",
              cinNumber: apiData.cinNumber || "",
              yearFounded: apiData.yearFounded || "",
              companySize: apiData.companySize || "",
              headquartersLocation:
                apiData.headquartersLocation || apiData.location || "",
              fullAddress:
                apiData.fullAddress || apiData.companyDescription || "",
            };

            Object.keys(formData).forEach((key) => {
              if (formData[key]) {
                setValue(key, formData[key], {
                  shouldValidate: false,
                  shouldDirty: false,
                  shouldTouch: false,
                });
              }
            });

            localStorage.setItem("companyInfoData", JSON.stringify(formData));
          }
        } catch {
          // Ignore prefill errors
        }
      }
    };

    loadCompanyData();
  }, [setValue]);

  const handlePhoneInput = useCallback((event, maxLength = 10) => {
    event.target.value = sanitizePhoneNumber(event.target.value, maxLength);
  }, []);

  const submitForm = async (data) => {
    setIsApiSubmitting(true);
    try {
      const apiPayload = {
        organizationName: data.organizationName,
        officialEmail: data.officeEmail,
        contactNumber: data.contactNo,
        whatsappNumber: data.whatsappNo || "",
        linkedin: data.linkedin || "",
        instagram: data.instagram || "",
        website: data.websiteUrl || "",
        registrationNumber: data.registrationNumber || "",
        cinNumber: data.cinNumber || "",
        yearFounded: data.yearFounded || "",
        companySize: data.companySize,
        location: data.headquartersLocation,
        headquartersLocation: data.headquartersLocation,
        fullAddress: data.fullAddress,
        companyDescription:
          data.fullAddress ||
          `${data.organizationName} based in ${data.headquartersLocation}`,
        industry: "Technology",
        registrationDate: data.yearFounded
          ? `${data.yearFounded}-01-01`
          : new Date().toISOString().split("T")[0],
      };

      // Clean empty strings for optional fields
      Object.keys(apiPayload).forEach((key) => {
        if (apiPayload[key] === "") {
          delete apiPayload[key];
        }
      });

      const response = await companyInfo(apiPayload);

      if (response && response.success !== false) {
        try {
          localStorage.setItem("companyInfoData", JSON.stringify(data));
        } catch (storageError) {
          console.error("Failed to save to localStorage:", storageError);
        }

        onSubmitSuccess?.(data);
      } else {
        const errorMessage =
          response?.error?.message ||
          response?.error ||
          "Failed to save company information. Please try again.";
        alert(errorMessage);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setIsApiSubmitting(false);
    }
  };

  // Thin, clean 1px border styling with subtle focus ring (never thick/mota)
  const getInputClass = (hasError) =>
    `w-full h-11 px-3.5 rounded-lg border bg-white text-sm text-[#101828] placeholder:text-[#94A3B8] outline-none transition ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-100"
        : "border-[#D0D5DD] focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF]/20"
    }`;

  const getTextareaClass = (hasError) =>
    `w-full p-3.5 rounded-lg border bg-white text-sm text-[#101828] placeholder:text-[#94A3B8] outline-none transition resize-y ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-100"
        : "border-[#D0D5DD] focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF]/20"
    }`;

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      {/* ================= CARD HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#101828]">
            Company details
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#475467]">
            Add the official information for your organization.
          </p>
        </div>

        <span className="self-start sm:self-auto px-2.5 py-1 rounded-md bg-[#EFF4FF] border border-[#D1E0FF] text-[#155EEF] text-[11px] font-bold tracking-wide uppercase shrink-0">
          STEP 2 OF 2
        </span>
      </div>

      {/* Blue progress bar accent */}
      <div className="h-[3px] w-full bg-[#155EEF] rounded-full mt-3.5 mb-7" />

      {/* ================= SECTION 01: COMPANY INFORMATION ================= */}
      <div>
        {/* Section Header */}
        <div className="flex items-center gap-2.5 mb-5">
          <span className="w-6 h-6 rounded bg-[#EFF4FF] text-[#155EEF] font-bold text-xs flex items-center justify-center shrink-0">
            01
          </span>
          <div>
            <h3 className="text-sm font-bold text-[#101828]">
              Company information
            </h3>
            <p className="text-xs text-[#64748B]">
              Official contact details and online profiles.
            </p>
          </div>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
          {/* Company Name */}
          <div>
            <label
              htmlFor="organizationName"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              COMPANY NAME <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="organizationName"
              type="text"
              placeholder="Registered company name"
              className={getInputClass(errors.organizationName)}
              {...register("organizationName", {
                required: FIELD_ERROR_MESSAGES.required("Company Name"),
              })}
            />
            {errors.organizationName && (
              <span className={ERROR_CLASSES}>
                {errors.organizationName.message}
              </span>
            )}
          </div>

          {/* Official Company Email */}
          <div>
            <label
              htmlFor="officeEmail"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              OFFICIAL COMPANY EMAIL <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="officeEmail"
              type="email"
              placeholder="hr@company.com"
              className={getInputClass(errors.officeEmail)}
              {...register("officeEmail", {
                required: FIELD_ERROR_MESSAGES.required(
                  "Official Company Email"
                ),
                pattern: {
                  value: EMAIL_REGEX,
                  message: FIELD_ERROR_MESSAGES.email,
                },
              })}
            />
            {errors.officeEmail && (
              <span className={ERROR_CLASSES}>
                {errors.officeEmail.message}
              </span>
            )}
          </div>

          {/* Company Contact Number */}
          <div>
            <label
              htmlFor="contactNo"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              COMPANY CONTACT NUMBER <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="contactNo"
              type="tel"
              maxLength={10}
              placeholder="+91 98765 43210"
              className={getInputClass(errors.contactNo)}
              onInput={(e) => handlePhoneInput(e, 10)}
              {...register("contactNo", {
                required: FIELD_ERROR_MESSAGES.required(
                  "Company Contact Number"
                ),
                pattern: {
                  value: PHONE_REGEX,
                  message: FIELD_ERROR_MESSAGES.phone,
                },
              })}
            />
            {errors.contactNo && (
              <span className={ERROR_CLASSES}>{errors.contactNo.message}</span>
            )}
          </div>

          {/* Company Whatsapp */}
          <div>
            <label
              htmlFor="whatsappNo"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              COMPANY WHATSAPP <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="whatsappNo"
              type="tel"
              maxLength={10}
              placeholder="+91 98765 43210"
              className={getInputClass(errors.whatsappNo)}
              onInput={(e) => handlePhoneInput(e, 10)}
              {...register("whatsappNo", {
                pattern: {
                  value: PHONE_REGEX,
                  message: FIELD_ERROR_MESSAGES.whatsapp,
                },
              })}
            />
            {errors.whatsappNo && (
              <span className={ERROR_CLASSES}>
                {errors.whatsappNo.message}
              </span>
            )}
          </div>

          {/* LinkedIn Company Page */}
          <div>
            <label
              htmlFor="linkedin"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              LINKEDIN COMPANY PAGE <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="linkedin"
              type="url"
              placeholder="https://linkedin.com/company/..."
              className={getInputClass(errors.linkedin)}
              {...register("linkedin")}
            />
          </div>

          {/* Instagram Profile */}
          <div>
            <label
              htmlFor="instagram"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              INSTAGRAM PROFILE <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="instagram"
              type="url"
              placeholder="https://instagram.com/..."
              className={getInputClass(errors.instagram)}
              {...register("instagram")}
            />
          </div>

          {/* Company Website - Spans 2 columns */}
          <div className="sm:col-span-2">
            <label
              htmlFor="websiteUrl"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              COMPANY WEBSITE <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="websiteUrl"
              type="url"
              placeholder="https://www.company.com"
              className={getInputClass(errors.websiteUrl)}
              {...register("websiteUrl")}
            />
          </div>
        </div>
      </div>

      {/* ================= SECTION 02: BUSINESS & REGISTRATION DETAILS ================= */}
      <div className="mt-8">
        {/* Section Header */}
        <div className="flex items-center gap-2.5 mb-5">
          <span className="w-6 h-6 rounded bg-[#EFF4FF] text-[#155EEF] font-bold text-xs flex items-center justify-center shrink-0">
            02
          </span>
          <div>
            <h3 className="text-sm font-bold text-[#101828]">
              Business & registration details
            </h3>
            <p className="text-xs text-[#64748B]">
              Help us identify and verify your organization.
            </p>
          </div>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
          {/* Registration Number */}
          <div>
            <label
              htmlFor="registrationNumber"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              REGISTRATION NUMBER <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="registrationNumber"
              type="text"
              placeholder="Company registration number"
              className={getInputClass(errors.registrationNumber)}
              {...register("registrationNumber")}
            />
          </div>

          {/* CIN Number */}
          <div>
            <label
              htmlFor="cinNumber"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              CIN NUMBER <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="cinNumber"
              type="text"
              placeholder="Corporate Identity Number"
              className={getInputClass(errors.cinNumber)}
              {...register("cinNumber")}
            />
          </div>

          {/* Year Founded */}
          <div>
            <label
              htmlFor="yearFounded"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              YEAR FOUNDED <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="yearFounded"
              type="text"
              maxLength={4}
              placeholder="e.g. 2018"
              className={getInputClass(errors.yearFounded)}
              {...register("yearFounded")}
            />
          </div>

          {/* Company Size */}
          <div>
            <label
              htmlFor="companySize"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              COMPANY SIZE <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <select
              id="companySize"
              className={`${getInputClass(errors.companySize)} cursor-pointer`}
              {...register("companySize", {
                required: FIELD_ERROR_MESSAGES.required("Company Size"),
              })}
            >
              <option value="">Select employee count</option>
              <option value="1-10">1-10 employees</option>
              <option value="11-50">11-50 employees</option>
              <option value="51-200">51-200 employees</option>
              <option value="201-500">201-500 employees</option>
              <option value="501-1000">501-1000 employees</option>
              <option value="1000+">1000+ employees</option>
            </select>
            {errors.companySize && (
              <span className={ERROR_CLASSES}>
                {errors.companySize.message}
              </span>
            )}
          </div>

          {/* Headquarters Location - Spans 2 columns */}
          <div className="sm:col-span-2">
            <label
              htmlFor="headquartersLocation"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              HEADQUARTERS LOCATION <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <input
              id="headquartersLocation"
              type="text"
              placeholder="City, State, Country"
              className={getInputClass(errors.headquartersLocation)}
              {...register("headquartersLocation", {
                required: FIELD_ERROR_MESSAGES.required(
                  "Headquarters Location"
                ),
              })}
            />
            {errors.headquartersLocation && (
              <span className={ERROR_CLASSES}>
                {errors.headquartersLocation.message}
              </span>
            )}
          </div>

          {/* Full Company Address - Spans 2 columns */}
          <div className="sm:col-span-2">
            <label
              htmlFor="fullAddress"
              className="text-[11px] font-bold text-[#344054] uppercase tracking-wider mb-1.5 block"
            >
              FULL COMPANY ADDRESS <span className="text-red-500 font-bold ml-0.5">*</span>
            </label>
            <textarea
              id="fullAddress"
              rows={3}
              placeholder="Building, street, area, city, state, postal code and country"
              className={getTextareaClass(errors.fullAddress)}
              {...register("fullAddress", {
                required: FIELD_ERROR_MESSAGES.required("Full Company Address"),
              })}
            />
            {errors.fullAddress && (
              <span className={ERROR_CLASSES}>
                {errors.fullAddress.message}
              </span>
            )}
          </div>
        </div>

        {/* Info Note Box */}
        <div className="mt-5 p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5">
          <Info size={16} className="text-[#475467] shrink-0 mt-0.5" />
          <p className="text-xs text-[#475467] leading-relaxed">
            <strong className="text-[#101828] font-semibold">
              Use official company information.
            </strong>{" "}
            Provide registration and CIN details where applicable to your
            organization&apos;s legal structure.
          </p>
        </div>
      </div>

      {/* ================= FOOTER / ACTION ================= */}
      <div className="mt-8 pt-6 border-t border-[#F1F5F9] flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-[#64748B] text-center sm:text-left">
          Your information is used for account setup and verification.
        </p>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={onCancel}
            disabled={isApiSubmitting}
            className="w-1/2 sm:w-auto h-11 px-5 rounded-lg border border-[#D0D5DD] bg-white text-[#344054] font-semibold text-sm hover:bg-gray-50 transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            ‹ Back
          </button>

          <button
            type="submit"
            disabled={isSubmitting || isApiSubmitting}
            className="w-1/2 sm:w-auto h-11 px-6 rounded-lg bg-[#155EEF] hover:bg-[#004AC6] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isApiSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <span>Complete Profile</span>
                <Check size={16} strokeWidth={2.5} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};

export default CompanyForm;
