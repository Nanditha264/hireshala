import React from "react";
import { Pencil } from "lucide-react";
import { StepCard, TextField, ResumeUpload } from "./FormUI";

export function PersonalInformationSection({
  values, errors, handleChange, handleBlur,
  isEditingContact, handleEditProfileToggle,
  onResumeSelect
}) {
  return (
    <StepCard stepNumber={1} title="Personal Information" badge="(Auto-fetched)" description="We've pre-filled your details from your Hireshala profile. Please review and confirm."
      headerRight={
        <button type="button" onClick={handleEditProfileToggle} className="flex items-center gap-2 h-[38px] px-4 rounded-lg border border-[#2563EB] cursor-pointer">
          <Pencil size={16} strokeWidth={1.33} className="text-[#2563EB]" />
          <span className="font-inter font-semibold text-[14px] text-[#2563EB]">{isEditingContact ? "Lock Fields" : "Edit Profile"}</span>
        </button>
      }>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
        <TextField label="Full Name" value={values.fullName} onChange={handleChange("fullName")} onBlur={handleBlur("fullName")} error={errors.fullName} disabled />
        <TextField label="Email Address" type="email" required value={values.email} onChange={handleChange("email")} onBlur={handleBlur("email")} error={errors.email} disabled={!isEditingContact} />
        <TextField label="Mobile Number" type="tel" inputMode="numeric" maxLength={10} required value={values.mobile} onChange={handleChange("mobile")} onBlur={handleBlur("mobile")} error={errors.mobile} disabled={!isEditingContact} />
        <TextField label="College / University" value={values.college} onChange={handleChange("college")} onBlur={handleBlur("college")} error={errors.college} disabled />
        <TextField label="Graduation Year" inputMode="numeric" maxLength={4} value={values.gradYear} onChange={handleChange("gradYear")} onBlur={handleBlur("gradYear")} error={errors.gradYear} disabled />
        <TextField label="Degree" value={values.degree} onChange={handleChange("degree")} onBlur={handleBlur("degree")} error={errors.degree} disabled />
        <TextField label="Preferred Location" value={values.location} onChange={handleChange("location")} onBlur={handleBlur("location")} error={errors.location} disabled />
      </div>
      <ResumeUpload onFileSelect={onResumeSelect} />
    </StepCard>
  );
}
