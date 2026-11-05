import React, { memo, useState } from "react";
import { X, UserPlus, AlertCircle } from "lucide-react";
import {
  GENDER_OPTIONS,
  PASSING_YEAR_OPTIONS,
  STATE_OPTIONS,
  PERCENTAGE_RANGE_OPTIONS,
  DEGREE_OPTIONS,
  TOTAL_EXPERIENCE_OPTIONS,
} from "../data/userManagementMockData";

const AddUserModal = memo(function AddUserModal({
  isOpen,
  onClose,
  onAddUser,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    gender: "Female",
    passingYear: "2025",
    degree: "B.Tech",
    collegeName: "",
    currentState: "Maharashtra",
    currentCity: "",
    birthplaceState: "Maharashtra",
    collegeState: "Maharashtra",
    tenthPercentage: "Above 60%",
    twelfthPercentage: "Above 60%",
    internshipExp: "No",
    fullTimeExp: "No",
    totalExp: "0-1 yrs",
    whichRoleLookingFor: "Software Engineer",
    status: "Complete Profile",
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Candidate name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.mobileNo.trim()) {
      newErrors.mobileNo = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobileNo.replace(/[^0-9]/g, ""))) {
      newErrors.mobileNo = "Enter a valid 10-digit mobile number";
    }
    if (!formData.collegeName.trim()) {
      newErrors.collegeName = "College name is required";
    }
    if (!formData.currentCity.trim()) {
      newErrors.currentCity = "Current city is required";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const uniqueId = `HRS${randomSuffix}`;
    const isComplete = formData.status === "Complete Profile";

    const newUser = {
      id: Date.now(),
      uniqueId,
      name: formData.name.trim(),
      email: formData.email.trim(),
      mobileNo: formData.mobileNo.trim(),
      gender: formData.gender,
      passingYear: formData.passingYear,
      degree: formData.degree,
      collegeName: formData.collegeName.trim(),
      currentState: formData.currentState,
      currentCity: formData.currentCity.trim(),
      birthplaceState: formData.birthplaceState,
      collegeState: formData.collegeState,
      tenthPercentage: formData.tenthPercentage,
      twelfthPercentage: formData.twelfthPercentage,
      internshipExp: formData.internshipExp,
      fullTimeExp: formData.fullTimeExp,
      totalExp: formData.totalExp,
      whichRoleLookingFor: formData.whichRoleLookingFor.trim(),
      role: formData.whichRoleLookingFor.trim(),
      status: formData.status,
      profileCompleted: isComplete,
      profilePercentage: isComplete ? 100 : 55,
      isBlocked: false,
      createdAt: new Date().toISOString().slice(0, 10),
      createdDate: new Date().toISOString().slice(0, 10),
    };

    onAddUser(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] font-['Inter',sans-serif] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-[#FAFBFD] sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 text-[#0A58D0] flex items-center justify-center shrink-0">
              <UserPlus className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-medium text-slate-800 tracking-tight">
                Add Candidate Account
              </h3>
              <p className="text-xs text-slate-400 font-normal mt-0.5">
                Register a new candidate profile into the platform database.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 text-xs font-normal">
          {/* Section 1: Basic Information */}
          <div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 block mb-2.5">
              1. Basic Credentials
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Aarav Sharma"
                  className={`w-full h-8.5 px-3 rounded-lg border text-xs text-slate-700 placeholder:text-slate-400 outline-none transition-all ${
                    errors.name
                      ? "border-rose-400 focus:border-rose-500 bg-rose-50/20"
                      : "border-slate-200 hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15 bg-white"
                  }`}
                />
                {errors.name && (
                  <p className="text-[10px] text-rose-500 mt-1 flex items-center gap-1 font-normal">
                    <AlertCircle className="w-3 h-3" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. aarav@example.com"
                  className={`w-full h-8.5 px-3 rounded-lg border text-xs text-slate-700 placeholder:text-slate-400 outline-none transition-all ${
                    errors.email
                      ? "border-rose-400 focus:border-rose-500 bg-rose-50/20"
                      : "border-slate-200 hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15 bg-white"
                  }`}
                />
                {errors.email && (
                  <p className="text-[10px] text-rose-500 mt-1 flex items-center gap-1 font-normal">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Mobile Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  name="mobileNo"
                  value={formData.mobileNo}
                  onChange={handleChange}
                  placeholder="e.g. 9876543210"
                  className={`w-full h-8.5 px-3 rounded-lg border text-xs text-slate-700 placeholder:text-slate-400 outline-none transition-all ${
                    errors.mobileNo
                      ? "border-rose-400 focus:border-rose-500 bg-rose-50/20"
                      : "border-slate-200 hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15 bg-white"
                  }`}
                />
                {errors.mobileNo && (
                  <p className="text-[10px] text-rose-500 mt-1 flex items-center gap-1 font-normal">
                    <AlertCircle className="w-3 h-3" /> {errors.mobileNo}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Gender & Education */}
          <div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 block mb-2.5">
              2. Academic & Education Profile
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {GENDER_OPTIONS.filter((g) => g !== "All Genders").map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Passing Year
                </label>
                <select
                  name="passingYear"
                  value={formData.passingYear}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {PASSING_YEAR_OPTIONS.filter((y) => y !== "All Years").map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Degree
                </label>
                <select
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {DEGREE_OPTIONS.filter((d) => d !== "All Degrees").map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  College Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="collegeName"
                  value={formData.collegeName}
                  onChange={handleChange}
                  placeholder="e.g. IIT Bombay"
                  className={`w-full h-8.5 px-3 rounded-lg border text-xs text-slate-700 placeholder:text-slate-400 outline-none transition-all ${
                    errors.collegeName
                      ? "border-rose-400 focus:border-rose-500 bg-rose-50/20"
                      : "border-slate-200 hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15 bg-white"
                  }`}
                />
                {errors.collegeName && (
                  <p className="text-[10px] text-rose-500 mt-1 flex items-center gap-1 font-normal">
                    <AlertCircle className="w-3 h-3" /> {errors.collegeName}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Location */}
          <div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 block mb-2.5">
              3. Location Information
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Current State
                </label>
                <select
                  name="currentState"
                  value={formData.currentState}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {STATE_OPTIONS.filter((s) => s !== "All States").map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Current City <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="currentCity"
                  value={formData.currentCity}
                  onChange={handleChange}
                  placeholder="e.g. Pune"
                  className={`w-full h-8.5 px-3 rounded-lg border text-xs text-slate-700 placeholder:text-slate-400 outline-none transition-all ${
                    errors.currentCity
                      ? "border-rose-400 focus:border-rose-500 bg-rose-50/20"
                      : "border-slate-200 hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15 bg-white"
                  }`}
                />
                {errors.currentCity && (
                  <p className="text-[10px] text-rose-500 mt-1 flex items-center gap-1 font-normal">
                    <AlertCircle className="w-3 h-3" /> {errors.currentCity}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Birthplace State
                </label>
                <select
                  name="birthplaceState"
                  value={formData.birthplaceState}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {STATE_OPTIONS.filter((s) => s !== "All States").map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  College State
                </label>
                <select
                  name="collegeState"
                  value={formData.collegeState}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {STATE_OPTIONS.filter((s) => s !== "All States").map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Section 4: Grades & Professional Experience */}
          <div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 block mb-2.5">
              4. Scores, Experience & Target Role
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  10th Percentage
                </label>
                <select
                  name="tenthPercentage"
                  value={formData.tenthPercentage}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {PERCENTAGE_RANGE_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  12th Percentage
                </label>
                <select
                  name="twelfthPercentage"
                  value={formData.twelfthPercentage}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {PERCENTAGE_RANGE_OPTIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Total Experience
                </label>
                <select
                  name="totalExp"
                  value={formData.totalExp}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  {TOTAL_EXPERIENCE_OPTIONS.filter((e) => e !== "All Ranges").map((e) => (
                    <option key={e} value={e}>
                      {e}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Target Role
                </label>
                <input
                  type="text"
                  name="whichRoleLookingFor"
                  value={formData.whichRoleLookingFor}
                  onChange={handleChange}
                  placeholder="e.g. Frontend Developer"
                  className="w-full h-8.5 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 placeholder:text-slate-400 outline-none hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15"
                />
              </div>
            </div>
          </div>

          {/* Section 5: Profile Status */}
          <div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 block mb-2.5">
              5. Account Status
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Initial Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  <option value="Complete Profile">Complete Profile (100%)</option>
                  <option value="Incomplete Profile">Incomplete Profile (55%)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Internship Experience
                </label>
                <select
                  name="internshipExp"
                  value={formData.internshipExp}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-normal text-slate-600 mb-1">
                  Full Time Experience
                </label>
                <select
                  name="fullTimeExp"
                  value={formData.fullTimeExp}
                  onChange={handleChange}
                  className="w-full h-8.5 px-2.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer"
                >
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-normal text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#0A58D0] hover:bg-[#0848AA] text-white text-xs font-normal shadow-xs hover:shadow transition-all cursor-pointer inline-flex items-center gap-1.5"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Create Account</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

export default AddUserModal;
