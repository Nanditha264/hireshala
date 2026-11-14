import { Pencil } from "lucide-react";
import { StepCard, TextField, ResumeUpload } from "./FormUI";

const isMissingValue = (value) => {
  const normalized = String(value ?? "").trim();
  return !normalized || normalized.toUpperCase() === "N/A";
};

export function PersonalInformationSection({
  values,
  errors,
  handleChange,
  handleBlur,
  isEditingContact,
  handleEditProfileToggle,
  onResumeSelect,
}) {
  // Existing profile values stay protected by default. If a required value
  // was not available in the profile, the field remains editable so the user
  // can complete the application without being blocked.
  const fullNameDisabled = !isMissingValue(values.fullName) && !isEditingContact;
  const emailDisabled = !isMissingValue(values.email) && !isEditingContact;
  const mobileDisabled = !isMissingValue(values.mobile) && !isEditingContact;
  const collegeDisabled = !isMissingValue(values.college) && !isEditingContact;
  const gradYearDisabled = !isMissingValue(values.gradYear) && !isEditingContact;
  const degreeDisabled = !isMissingValue(values.degree) && !isEditingContact;
  const locationDisabled = !isMissingValue(values.location) && !isEditingContact;

  const displayValue = (value) => (isMissingValue(value) ? "" : value);

  return (
    <StepCard
      stepNumber={1}
      title="Personal Information"
      badge="(Auto-fetched)"
      description="We've pre-filled your details from your Hireshala profile. Please review and confirm."
      headerRight={
        <button
          type="button"
          onClick={handleEditProfileToggle}
          className="flex items-center gap-2 h-[38px] px-4 rounded-lg border border-[#2563EB] cursor-pointer"
        >
          <Pencil size={16} strokeWidth={1.33} className="text-[#2563EB]" />
          <span className="font-inter font-semibold text-[14px] text-[#2563EB]">
            {isEditingContact ? "Lock Fields" : "Edit Profile"}
          </span>
        </button>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
        <TextField
          label="Full Name"
          required
          value={displayValue(values.fullName)}
          onChange={handleChange("fullName")}
          onBlur={handleBlur("fullName")}
          error={errors.fullName}
          disabled={fullNameDisabled}
        />

        <TextField
          label="Email Address"
          type="email"
          required
          value={displayValue(values.email)}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
          error={errors.email}
          disabled={emailDisabled}
        />

        <TextField
          label="Mobile Number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          required
          value={displayValue(values.mobile)}
          onChange={handleChange("mobile")}
          onBlur={handleBlur("mobile")}
          error={errors.mobile}
          disabled={mobileDisabled}
        />

        <TextField
          label="College / University"
          required
          value={displayValue(values.college)}
          onChange={handleChange("college")}
          onBlur={handleBlur("college")}
          error={errors.college}
          disabled={collegeDisabled}
        />

        <TextField
          label="Graduation Year"
          required
          inputMode="numeric"
          maxLength={4}
          value={displayValue(values.gradYear)}
          onChange={handleChange("gradYear")}
          onBlur={handleBlur("gradYear")}
          error={errors.gradYear}
          disabled={gradYearDisabled}
        />

        <TextField
          label="Degree"
          required
          value={displayValue(values.degree)}
          onChange={handleChange("degree")}
          onBlur={handleBlur("degree")}
          error={errors.degree}
          disabled={degreeDisabled}
        />

        <TextField
          label="Preferred Location"
          required
          value={displayValue(values.location)}
          onChange={handleChange("location")}
          onBlur={handleBlur("location")}
          error={errors.location}
          disabled={locationDisabled}
        />
      </div>

      {/* Keep the original application behavior: resume is provided as a
          public link / Drive URL, not uploaded as a local file. */}
      <ResumeUpload onFileSelect={onResumeSelect} />
    </StepCard>
  );
}

export default PersonalInformationSection;
