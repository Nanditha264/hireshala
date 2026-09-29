import React, { useState } from "react";
import { Trash2, Edit2, ChevronDown } from "lucide-react";
import DobPicker from "./DobPicker";
/**
 * BaseExperienceForm Component
 * Shared implementation for InternshipForm and FullTimeForm to eliminate code duplication for SonarQube quality gates.
 */
const BaseExperienceForm = ({
  title,
  items = [],
  setItems,
  isInternship = false,
  idPrefix = "exp",
  updateButtonText,
  addButtonText,
}) => {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    joiningDate: "",
    duration: "",
    lastWorkingDate: "",
    currentlyWorking: false,
  });
const today = new Date().toISOString().split("T")[0];
  const [errors, setErrors] = useState({});
  const [editingIndex, setEditingIndex] = useState(null);

  const hasNumbers = /[0-9]/;
  const alphabetOnlyRegex = /^[a-zA-Z\s.\-']*$/;

  const handleInputChange = (field, value) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === "currentlyWorking" && value === true) {
        updated.lastWorkingDate = "";
      }
      
      if (isInternship) {
        if (field === "joiningDate" || field === "duration") {
          if (updated.joiningDate && updated.duration) {
            const months = parseInt(updated.duration);
            if (!isNaN(months)) {
              const date = new Date(updated.joiningDate);
              date.setMonth(date.getMonth() + months);
              updated.lastWorkingDate = date.toISOString().split("T")[0];
            }
          } else if (updated.joiningDate && updated.lastWorkingDate) {
            const start = new Date(updated.joiningDate);
            const end = new Date(updated.lastWorkingDate);
            if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start) {
              const m = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
              if (m >= 1 && m <= 12) {
                updated.duration = `${m} ${m === 1 ? "Month" : "Months"}`;
              }
            }
          }
        } else if (field === "lastWorkingDate") {
          if (updated.joiningDate && updated.lastWorkingDate) {
            const start = new Date(updated.joiningDate);
            const end = new Date(updated.lastWorkingDate);
            if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start) {
              const m = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
              if (m >= 1 && m <= 12) {
                updated.duration = `${m} ${m === 1 ? "Month" : "Months"}`;
              }
            }
          }
        }
      }
      
      return updated;
    });

    setErrors((prev) => {
      const updated = { ...prev };
      if (field === "company") {
        if (!value.trim()) {
          updated.company = "";
        } else if (hasNumbers.test(value) || !alphabetOnlyRegex.test(value)) {
          updated.company = "Company name must contain only letters and spaces";
        } else {
          updated.company = "";
        }
      } else if (field === "role") {
        if (!value.trim()) {
          updated.role = "";
        } else if (hasNumbers.test(value) || !alphabetOnlyRegex.test(value)) {
          updated.role = "Role / Job Title must contain only letters and spaces";
        } else {
          updated.role = "";
        }
      } else if (updated[field]) {
        updated[field] = "";
      }
      return updated;
    });
  };

  const validate = () => {
    const newErrors = {};

    const companyTrimmed = formData.company.trim();
    if (!companyTrimmed) {
      newErrors.company = "Company / Organization Name is required";
    } else if (hasNumbers.test(companyTrimmed) || !alphabetOnlyRegex.test(companyTrimmed)) {
      newErrors.company = "Company name must contain only letters and spaces";
    }

    const roleTrimmed = formData.role.trim();
    if (!roleTrimmed) {
      newErrors.role = "Role / Job Title is required";
    } else if (hasNumbers.test(roleTrimmed) || !alphabetOnlyRegex.test(roleTrimmed)) {
      newErrors.role = "Role / Job Title must contain only letters and spaces";
    }

    if (!formData.joiningDate.trim()) {
      newErrors.joiningDate = "Joining Date is required";
    }

    if (isInternship && !formData.duration) {
      newErrors.duration = "Duration is required";
    }

    if (!formData.currentlyWorking && !formData.lastWorkingDate.trim()) {
      newErrors.lastWorkingDate = "Last Working Date is required";
    } else if (!formData.currentlyWorking && formData.lastWorkingDate && formData.joiningDate) {
      if (new Date(formData.lastWorkingDate) <= new Date(formData.joiningDate)) {
        newErrors.lastWorkingDate = "Last working date must be after joining date";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddExperience = () => {
    if (!validate()) return;

    if (editingIndex !== null) {
      const updated = [...items];
      updated[editingIndex] = formData;
      setItems(updated);
      setEditingIndex(null);
    } else {
      setItems([...items, formData]);
    }

    setFormData({
      company: "",
      role: "",
      joiningDate: "",
      duration: "",
      lastWorkingDate: "",
      currentlyWorking: false,
    });

    setErrors({});
  };

  const handleEdit = (index) => {
    setFormData(items[index]);
    setEditingIndex(index);
    setErrors({});
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));

    if (editingIndex === index) {
      setEditingIndex(null);
      setFormData({
        company: "",
        role: "",
        joiningDate: "",
        duration: "",
        lastWorkingDate: "",
        currentlyWorking: false,
      });
      setErrors({});
    }
  };

  let minLastWorkingDate = "1970-01-01";
  if (formData.joiningDate) {
    const minDate = new Date(formData.joiningDate);
    if (isInternship && formData.duration) {
      const months = parseInt(formData.duration);
      if (!isNaN(months)) {
        minDate.setMonth(minDate.getMonth() + months);
      }
    } else {
      minDate.setDate(minDate.getDate() + 1);
    }
    minLastWorkingDate = minDate.toISOString().split("T")[0];
  }

  return (
    <div className="w-full font-inter">
      {/* Title */}
      <h2 className="mb-6 text-[18px] font-bold text-[#1E293B]">
        {title}
      </h2>

      {/* Added Experiences Summary List */}
      {items.length > 0 && (
        <div className="mb-6 flex flex-col gap-3">
          {items.map((exp, idx) => {
            const itemKey = exp.id || `${exp.company}-${exp.role}-${exp.joiningDate || idx}`;
            return (
              <div
                key={itemKey}
                className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-sm"
              >
                <div className="flex flex-col gap-1">
                  <span className="text-[15px] font-semibold text-[#0F172A]">
                    {exp.role} at {exp.company}
                  </span>

                  <span className="text-[13px] font-medium text-[#64748B]">
                    {exp.joiningDate} - {exp.currentlyWorking ? "Present" : exp.lastWorkingDate}
                    {isInternship && exp.duration ? ` • ${exp.duration}` : ""}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(idx)}
                    className="p-1.5 text-[#3B82F6] hover:bg-blue-100 rounded-lg transition cursor-pointer"
                    title="Edit Experience"
                  >
                    <Edit2 size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(idx)}
                    className="p-1.5 text-red-500 hover:bg-red-100 rounded-lg transition cursor-pointer"
                    title="Delete Experience"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Input Form Fields Grid matching Figma specs */}
      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        {/* Company / Organization Name */}
        <div className="flex flex-col min-w-0">
          <label htmlFor={`${idPrefix}-company`} className="mb-2 text-[14px] font-medium text-[#334155]">
            Company / Organization Name
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            value={formData.company}
            onChange={(e) => handleInputChange("company", e.target.value)}
            placeholder="Google, Stripe, Local startup"
            className={`h-[46px] w-full rounded-xl border ${
              errors.company ? "border-red-500" : "border-[#CBD5E1]"
            } bg-white px-4 text-[14px] text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF] transition-all`}
          />

          {errors.company && (
            <span className="mt-1 text-[12px] font-medium text-red-500">
              {errors.company}
            </span>
          )}
        </div>

        {/* Your Role / Job Title */}
        <div className="flex flex-col min-w-0">
          <label htmlFor={`${idPrefix}-role`} className="mb-2 text-[14px] font-medium text-[#334155]">
            Your Role / Job Title
          </label>
          <input
            id={`${idPrefix}-role`}
            type="text"
            value={formData.role}
            onChange={(e) => handleInputChange("role", e.target.value)}
            placeholder="Frontend developer Intern, Junior Engineer"
            className={`h-[46px] w-full rounded-xl border ${
              errors.role ? "border-red-500" : "border-[#CBD5E1]"
            } bg-white px-4 text-[14px] text-[#0F172A] outline-none placeholder:text-[#94A3B8] focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF] transition-all`}
          />

          {errors.role && (
            <span className="mt-1 text-[12px] font-medium text-red-500">
              {errors.role}
            </span>
          )}
        </div>

        {/* Joining Date */}
        <div className="flex flex-col min-w-0">
          <label htmlFor={`${idPrefix}-joiningDate`} className="mb-2 text-[14px] font-medium text-[#334155]">
            Joining Date
          </label>
         <DobPicker
  name={`${idPrefix}-joiningDate`}
  value={formData.joiningDate}
  onChange={(e) =>
    handleInputChange("joiningDate", e.target.value)
  }
  min="1970-01-01"
  error={errors.joiningDate}
/>

          {errors.joiningDate && (
            <span className="mt-1 text-[12px] font-medium text-red-500">
              {errors.joiningDate}
            </span>
          )}
        </div>

        {/* Duration (Only for Internship) */}
        {isInternship && (
          <div className="flex flex-col min-w-0">
            <label htmlFor={`${idPrefix}-duration`} className="mb-2 text-[14px] font-medium text-[#334155]">
              Duration
            </label>
            <div className="relative">
              <select
                id={`${idPrefix}-duration`}
                value={formData.duration}
                onChange={(e) => handleInputChange("duration", e.target.value)}
                className={`h-[46px] w-full appearance-none rounded-xl border ${
                  errors.duration ? "border-red-500" : "border-[#CBD5E1]"
                } bg-white px-4 text-[14px] font-inter font-normal ${
                  formData.duration ? "text-[#0F172A]" : "text-[#94A3B8]"
                } outline-none focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF] transition-all cursor-pointer`}
              >
                <option value="" disabled className="text-[#94A3B8]">
                  Select duration
                </option>
                {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => {
                  const label = `${m} ${m === 1 ? "Month" : "Months"}`;
                  return (
                    <option key={m} value={label} className="text-[#0F172A]">
                      {label}
                    </option>
                  );
                })}
              </select>

              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
            </div>

            {errors.duration && (
              <span className="mt-1 text-[12px] font-medium text-red-500">
                {errors.duration}
              </span>
            )}
          </div>
        )}

        {/* Last Working Date */}
        <div className="flex flex-col min-w-0">
          <label htmlFor={`${idPrefix}-lastWorkingDate`} className="mb-2 text-[14px] font-medium text-[#334155]">
            Last Working Date
          </label>
          <DobPicker
  name={`${idPrefix}-lastWorkingDate`}
  value={formData.lastWorkingDate}
  onChange={(e) =>
    handleInputChange("lastWorkingDate", e.target.value)
  }
  min={minLastWorkingDate}
  error={errors.lastWorkingDate}
  disabled={formData.currentlyWorking}
/>

          {errors.lastWorkingDate && (
            <span className="mt-1 text-[12px] font-medium text-red-500">
              {errors.lastWorkingDate}
            </span>
          )}

          {/* Currently Working Checkbox */}
          <div className="mt-3 flex items-center gap-2">
            <input
              type="checkbox"
              id={`${idPrefix}-currentlyWorking`}
              checked={formData.currentlyWorking}
              onChange={(e) =>
                handleInputChange("currentlyWorking", e.target.checked)
              }
              className="h-4 w-4 rounded border-[#CBD5E1] text-[#155EEF] accent-[#155EEF] cursor-pointer"
            />

            <label
              htmlFor={`${idPrefix}-currentlyWorking`}
              className="cursor-pointer text-[13px] font-semibold text-[#64748B]"
            >
              Currently Working
            </label>
          </div>
        </div>
      </div>

      {/* Add Experience Button */}
      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={handleAddExperience}
          className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-xl border-2 border-[#155EEF] bg-white px-5 text-[14px] font-semibold text-[#155EEF] shadow-sm transition hover:bg-blue-50 active:scale-95 cursor-pointer"
        >
          {editingIndex !== null ? updateButtonText : addButtonText}
        </button>
      </div>
    </div>
  );
};

export default BaseExperienceForm;
