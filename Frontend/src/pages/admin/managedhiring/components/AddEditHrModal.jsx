import React, { memo, useState, useEffect } from "react";
import { X, Check } from "lucide-react";
import { JOB_CATEGORY_OPTIONS } from "../data/mockManagedHiringData";

const AddEditHrModal = memo(function AddEditHrModal({
  isOpen,
  onClose,
  onSave,
  hr = null,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    status: "Active",
    categories: ["Internships", "Fresher jobs"],
  });
  const [error, setError] = useState("");

  const isEditing = Boolean(hr && hr.id);

  useEffect(() => {
    if (hr) {
      setFormData({
        name: hr.name || "",
        email: hr.email || "",
        mobile: hr.mobile || "",
        status: hr.status || "Active",
        categories: hr.categories || ["Internships"],
      });
    } else {
      setFormData({
        name: "",
        email: "",
        mobile: "",
        status: "Active",
        categories: ["Internships", "Fresher jobs"],
      });
    }
    setError("");
  }, [hr, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const initials = formData.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

    const savedRecord = {
      ...(hr || {}),
      id: hr?.id || `hr_${Date.now()}`,
      hrId: hr?.hrId || `HR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      status: formData.status,
      categories: formData.categories,
      initials: initials || "HR",
      today: hr?.today ?? 0,
      thisMonth: hr?.thisMonth ?? 0,
      thisYear: hr?.thisYear ?? 0,
      allTime: hr?.allTime ?? 0,
      paidApplicationsThisMonth: hr?.paidApplicationsThisMonth ?? 0,
      amountThisMonth: hr?.amountThisMonth ?? 0,
    };

    onSave(savedRecord);
    onClose();
  };

  const toggleCategory = (cat) => {
    setFormData((prev) => {
      const exists = prev.categories.includes(cat);
      if (exists) {
        return {
          ...prev,
          categories: prev.categories.filter((c) => c !== cat),
        };
      }
      return {
        ...prev,
        categories: [...prev.categories, cat],
      };
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800">
              {isEditing ? "Edit HR Account" : "Add HR Account"}
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              {isEditing
                ? `Update details for ${hr?.name} (${hr?.hrId})`
                : "Create a new HR account for managed hiring operations"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium">
              {error}
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData((p) => ({ ...p, name: e.target.value }))
              }
              placeholder="e.g. Ananya Mehta"
              className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-800 outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData((p) => ({ ...p, email: e.target.value }))
              }
              placeholder="e.g. ananya.mehta@hireshala.in"
              className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-800 outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
            />
          </div>

          {/* Mobile No */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
              Mobile Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              required
              value={formData.mobile}
              onChange={(e) =>
                setFormData((p) => ({ ...p, mobile: e.target.value }))
              }
              placeholder="e.g. 98765 43210"
              className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-800 outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
            />
          </div>

          {/* Status */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
              Account Status
            </label>
            <select
              value={formData.status}
              onChange={(e) =>
                setFormData((p) => ({ ...p, status: e.target.value }))
              }
              className="w-full h-10 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-800 outline-none hover:border-slate-300 focus:border-[#005DF6] transition-all bg-white cursor-pointer"
            >
              <option value="Active">Active (Enabled)</option>
              <option value="Inactive">Inactive (Disabled)</option>
            </select>
          </div>

          {/* Assigned Job Categories */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1.5">
              Handled Job Categories
            </label>
            <div className="flex flex-wrap gap-2 pt-1">
              {JOB_CATEGORY_OPTIONS.filter((c) => c !== "All job categories").map(
                (cat) => {
                  const isChecked = formData.categories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        isChecked
                          ? "bg-blue-50 text-[#005DF6] border-[#005DF6]/40"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3 text-[#005DF6]" />}
                      <span>{cat}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-[#005DF6] hover:bg-[#004ECC] text-white text-xs font-medium shadow-xs transition-all cursor-pointer"
            >
              {isEditing ? "Save Changes" : "Create Account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

export default AddEditHrModal;
