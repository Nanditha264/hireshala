import React, { useState, useMemo, useRef, useEffect } from "react";
import { X, Calendar, ChevronLeft, ChevronRight } from "lucide-react";

export const ADMIN_PORTAL_MODULES = [
  { id: "dashboard", label: "Dashboard" },
  { id: "user_management", label: "User Management" },
  { id: "career_support", label: "Career Support" },
  { id: "student_contact_us_enquiry", label: "Student Contact Us Enquiry" },
  { id: "tpo_and_collect_list", label: "TPO and Collect List" },
  { id: "managed_hiring_enquiry", label: "Managed Hiring Enquiry" },
  { id: "company_list", label: "Company List" },
  { id: "internship_program_enquiry", label: "Internship Program Enquiry" },
  { id: "corporate_launchpad_enquiry", label: "Corporate Launchpad Enquiry" },
  { id: "internship_program_enrolls", label: "Internship Program Enrolls" },
  { id: "corporate_launchpad_enrolls", label: "Corporate Launchpad Enrolls" },
  { id: "payment_management", label: "Payment Management" },
  { id: "pricing_control", label: "Pricing Control" },
  { id: "managed_hiring_control", label: "Managed Hiring Control" },
  { id: "pre_job_control", label: "Pre-job Control" },
  { id: "manager_control", label: "Manager Control" },
  { id: "selected_students_tracker", label: "Selected Students Tracker" },
  { id: "recruiter_accounts_status", label: "Recruiter Accounts Status" },
  { id: "internships_posted_list", label: "Internships Posted List" },
  { id: "jobs_posted_list", label: "Jobs Posted List" },
  { id: "sub_admin_control", label: "Sub Admin Control" },
];

function ExpiryDatePicker({ value, onChange, error }) {
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState(() => new Date());
  const pickerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutsideClick = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = value
    ? (() => {
        const parts = value.split("-").map(Number);
        if (parts.length === 3) {
          const [d, m, y] = parts;
          const dt = new Date(y, m - 1, d);
          dt.setHours(0, 0, 0, 0);
          return isNaN(dt.getTime()) ? null : dt;
        }
        return null;
      })()
    : null;

  const monthStart = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
  const firstDay = monthStart.getDay();
  const daysInMonth = new Date(
    viewDate.getFullYear(),
    viewDate.getMonth() + 1,
    0
  ).getDate();

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const monthName = viewDate.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });

  const changeMonth = (amount) => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + amount, 1));
  };

  const handleDateSelect = (day) => {
    if (!day) return;
    const dayStr = String(day).padStart(2, "0");
    const monthStr = String(viewDate.getMonth() + 1).padStart(2, "0");
    const yearStr = viewDate.getFullYear();
    onChange(`${dayStr}-${monthStr}-${yearStr}`);
    setOpen(false);
  };

  return (
    <div className="relative" ref={pickerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border rounded-xl flex items-center justify-between text-left transition cursor-pointer select-none ${
          error ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-900"
        }`}
      >
        <span className={value ? "text-slate-800 font-medium" : "text-slate-400"}>
          {value || "dd-mm-yyyy"}
        </span>
        <Calendar size={16} className="text-slate-400 shrink-0" />
      </button>

      {open && (
        <div className="absolute left-0 bottom-full mb-2 sm:bottom-auto sm:top-full sm:mt-1.5 z-50 w-[280px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-3.5 animate-in fade-in zoom-in-95 duration-100 font-['Inter',sans-serif]">
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => changeMonth(-1)}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs font-bold text-slate-800">{monthName}</span>
            <button
              type="button"
              onClick={() => changeMonth(1)}
              className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 transition cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-[10px] font-semibold text-slate-400 mb-1.5">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {days.map((day, idx) => {
              if (!day) return <div key={`empty-${idx}`} />;
              const thisDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
              thisDate.setHours(0, 0, 0, 0);
              const isSelected = selectedDate && thisDate.getTime() === selectedDate.getTime();
              const isToday = thisDate.getTime() === today.getTime();

              return (
                <button
                  key={`day-${day}`}
                  type="button"
                  onClick={() => handleDateSelect(day)}
                  className={`h-7 w-7 text-xs rounded-lg flex items-center justify-center transition cursor-pointer ${
                    isSelected
                      ? "bg-[#0F172A] text-white font-bold shadow-xs"
                      : isToday
                      ? "border border-slate-900 text-slate-900 font-semibold"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreateSubAdminModal({ isOpen = true, onClose, onSave }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    role: "",
    password: "",
    confirmPassword: "",
    expiryDate: "",
    accountStatus: "Active",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  // Module permissions state: { [moduleId]: { page: boolean, view: boolean, edit: boolean } }
  const [permissions, setPermissions] = useState(() => {
    const initial = {};
    ADMIN_PORTAL_MODULES.forEach((mod) => {
      initial[mod.id] = { page: false, view: false, edit: false };
    });
    return initial;
  });

  if (!isOpen) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  // Toggle single module page access (checkbox in first column)
  const handleToggleModulePage = (moduleId) => {
    setPermissions((prev) => {
      const current = prev[moduleId] || { page: false, view: false, edit: false };
      const nextState = !current.page;
      return {
        ...prev,
        [moduleId]: {
          page: nextState,
          // When page is turned off, view and edit are reset to false
          view: nextState ? current.view : false,
          edit: nextState ? current.edit : false,
        },
      };
    });
  };

  // Toggle view permission (independent, only allowed if page is selected)
  const handleToggleView = (moduleId) => {
    setPermissions((prev) => {
      const current = prev[moduleId] || { page: false, view: false, edit: false };
      if (!current.page) return prev; // Cannot click unless page is checked!
      return {
        ...prev,
        [moduleId]: {
          ...current,
          view: !current.view,
        },
      };
    });
  };

  // Toggle edit permission (independent, only allowed if page is selected)
  const handleToggleEdit = (moduleId) => {
    setPermissions((prev) => {
      const current = prev[moduleId] || { page: false, view: false, edit: false };
      if (!current.page) return prev; // Cannot click unless page is checked!
      return {
        ...prev,
        [moduleId]: {
          ...current,
          edit: !current.edit,
        },
      };
    });
  };

  // Select All button
  const handleSelectAll = () => {
    const updated = {};
    ADMIN_PORTAL_MODULES.forEach((mod) => {
      updated[mod.id] = { page: true, view: true, edit: true };
    });
    setPermissions(updated);
  };

  // Clear All button
  const handleClearAll = () => {
    const updated = {};
    ADMIN_PORTAL_MODULES.forEach((mod) => {
      updated[mod.id] = { page: false, view: false, edit: false };
    });
    setPermissions(updated);
  };

  // Summary counts
  const { selectedPagesCount, viewAccessCount, editAccessCount } = useMemo(() => {
    let pages = 0;
    let view = 0;
    let edit = 0;

    Object.values(permissions).forEach((perm) => {
      if (perm.page || perm.view || perm.edit) pages += 1;
      if (perm.view) view += 1;
      if (perm.edit) edit += 1;
    });

    return {
      selectedPagesCount: pages,
      viewAccessCount: view,
      editAccessCount: edit,
    };
  }, [permissions]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email ID is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    }
    if (!formData.role.trim()) {
      newErrors.role = "Role is required";
    }
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.expiryDate) {
      newErrors.expiryDate = "Expiry date is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Determine access summary tag
    let accessSummary = "No Access";
    if (selectedPagesCount === ADMIN_PORTAL_MODULES.length) {
      accessSummary = "Full Access";
    } else if (selectedPagesCount > 0) {
      accessSummary = "Limited Access";
    }

    onSave?.({
      ...formData,
      permissions,
      accessSummary,
    });

    onClose?.();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/50 backdrop-blur-xs overflow-y-auto">
      <div className="fixed inset-0 cursor-default" onClick={onClose} />

      <div className="relative z-10 bg-white rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150 font-['Inter',sans-serif]">
        {/* MODAL HEADER */}
        <div className="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
          <h2 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight">
            Create Sub Admin Account
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* MODAL BODY (SCROLLABLE) */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* SECTION 1: ACCOUNT DETAILS */}
          <div>
            <h3 className="text-sm font-bold text-[#0F172A] mb-3.5">
              Account Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  placeholder="Enter full name"
                  className={`w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition ${errors.fullName ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-900"
                    }`}
                />
                {errors.fullName && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* Email ID */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Email ID <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder="Enter email address"
                  className={`w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition ${errors.email ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-900"
                    }`}
                />
                {errors.email && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.email}</p>
                )}
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => handleChange("mobile", e.target.value)}
                  placeholder="Enter mobile number"
                  className={`w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition ${errors.mobile ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-900"
                    }`}
                />
                {errors.mobile && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.mobile}</p>
                )}
              </div>

              {/* Role */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Role <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => handleChange("role", e.target.value)}
                  placeholder="e.g. Operations Executive"
                  className={`w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition ${errors.role ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-900"
                    }`}
                />
                {errors.role && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.role}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    placeholder="Minimum 8 characters"
                    className={`w-full pl-3.5 pr-16 py-2.5 text-xs md:text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition ${errors.password ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-900"
                      }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition cursor-pointer"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Confirm Password <span className="text-red-500">*</span>
                </label>
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleChange("confirmPassword", e.target.value)}
                  placeholder="Re-enter password"
                  className={`w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 transition ${errors.confirmPassword ? "border-red-400 focus:border-red-500" : "border-slate-200 focus:border-slate-900"
                    }`}
                />
                {errors.confirmPassword && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.confirmPassword}</p>
                )}
              </div>

              {/* Expiry Date */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Expiry Date <span className="text-red-500">*</span>
                </label>
                <ExpiryDatePicker
                  value={formData.expiryDate}
                  onChange={(val) => handleChange("expiryDate", val)}
                  error={errors.expiryDate}
                />
                {errors.expiryDate && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.expiryDate}</p>
                )}
              </div>

              {/* Account Status */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 select-none">
                  Account Status
                </label>
                <select
                  value={formData.accountStatus}
                  onChange={(e) => handleChange("accountStatus", e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs md:text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition text-slate-700 cursor-pointer"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 2: MODULE PERMISSIONS */}
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-bold text-[#0F172A]">
                Module Permissions
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer shadow-2xs"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer shadow-2xs"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* PERMISSIONS TABLE */}
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-2xs">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FAFBFD] border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider select-none">
                    <th className="py-3 px-4 font-bold text-slate-500 whitespace-nowrap">
                      ADMIN PORTAL PAGE
                    </th>
                    <th className="py-3 px-4 font-bold text-slate-500 whitespace-nowrap">
                      PAGE ACCESS
                    </th>
                    <th className="py-3 px-4 font-bold text-slate-500 whitespace-nowrap">
                      VIEW ACCESS
                    </th>
                    <th className="py-3 px-4 font-bold text-slate-500 whitespace-nowrap">
                      EDIT ACCESS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-normal text-slate-700">
                  {ADMIN_PORTAL_MODULES.map((module) => {
                    const perm = permissions[module.id] || { page: false, view: false, edit: false };
                    const isPageGranted = Boolean(perm.page);

                    return (
                      <tr
                        key={module.id}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        {/* 1. ADMIN PORTAL PAGE CHECKBOX & LABEL */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <label className="inline-flex items-center gap-3 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={isPageGranted}
                              onChange={() => handleToggleModulePage(module.id)}
                              className="w-4 h-4 rounded border-slate-300 text-[#0F172A] focus:ring-slate-900 cursor-pointer accent-[#0F172A]"
                            />
                            <span className="text-xs font-medium text-slate-800">
                              {module.label}
                            </span>
                          </label>
                        </td>

                        {/* 2. PAGE ACCESS STATUS */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          {isPageGranted ? (
                            <span className="text-xs font-medium text-emerald-600">
                              Granted
                            </span>
                          ) : (
                            <span className="text-xs font-normal text-slate-400">
                              Not granted
                            </span>
                          )}
                        </td>

                        {/* 3. VIEW ACCESS CHECKBOX (Disabled until page is checked) */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <label
                            className={`inline-flex items-center gap-2 select-none ${
                              isPageGranted
                                ? "cursor-pointer"
                                : "cursor-not-allowed opacity-40 pointer-events-none"
                            }`}
                          >
                            <input
                              type="checkbox"
                              disabled={!isPageGranted}
                              checked={Boolean(perm.view)}
                              onChange={() => handleToggleView(module.id)}
                              className="w-4 h-4 rounded border-slate-300 text-[#0F172A] focus:ring-slate-900 accent-[#0F172A] disabled:cursor-not-allowed"
                            />
                            <span
                              className={`text-xs font-normal ${
                                isPageGranted ? "text-slate-600" : "text-slate-400"
                              }`}
                            >
                              View
                            </span>
                          </label>
                        </td>

                        {/* 4. EDIT ACCESS CHECKBOX (Disabled until page is checked) */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <label
                            className={`inline-flex items-center gap-2 select-none ${
                              isPageGranted
                                ? "cursor-pointer"
                                : "cursor-not-allowed opacity-40 pointer-events-none"
                            }`}
                          >
                            <input
                              type="checkbox"
                              disabled={!isPageGranted}
                              checked={Boolean(perm.edit)}
                              onChange={() => handleToggleEdit(module.id)}
                              className="w-4 h-4 rounded border-slate-300 text-[#0F172A] focus:ring-slate-900 accent-[#0F172A] disabled:cursor-not-allowed"
                            />
                            <span
                              className={`text-xs font-normal ${
                                isPageGranted ? "text-slate-600" : "text-slate-400"
                              }`}
                            >
                              Edit
                            </span>
                          </label>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* SUMMARY COUNTER */}
            <div className="text-xs text-slate-500 font-normal mt-2.5 select-none">
              {selectedPagesCount} pages selected • {viewAccessCount} view access • {editAccessCount} edit access
            </div>
          </div>

          {/* HIDDEN SUBMIT BUTTON SO ENTER WORKS */}
          <button type="submit" className="hidden" />
        </form>

        {/* MODAL FOOTER */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 bg-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs md:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2 text-xs md:text-sm font-bold text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-xl shadow-xs transition cursor-pointer active:scale-95"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

