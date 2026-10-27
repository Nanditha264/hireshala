import React, { memo, useState, useEffect } from "react";
import { X, Trash2, ChevronDown, Calendar } from "lucide-react";

const EditHrModal = memo(function EditHrModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  hr = null,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    status: "Active",
    role: "",
    hrId: "",
    jobPostingLimit: 20,
    portalExpiry: "2026-11-30",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (hr) {
      setFormData({
        name: hr.name || "",
        email: hr.email || "",
        mobile: hr.mobile || "",
        status: hr.status || "Active",
        role: hr.role || "Talent Acquisition HR",
        hrId: hr.hrId || "HR-1025",
        jobPostingLimit: hr.jobPostingLimit ?? 20,
        portalExpiry: hr.portalExpiry || "2026-11-30",
      });
    }
    setError("");
  }, [hr, isOpen]);

  if (!isOpen || !hr) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const updatedRecord = {
      ...hr,
      name: formData.name.trim(),
      email: formData.email.trim(),
      mobile: formData.mobile.trim(),
      status: formData.status,
      role: formData.role.trim(),
      hrId: formData.hrId.trim(),
      jobPostingLimit: Number(formData.jobPostingLimit),
      portalExpiry: formData.portalExpiry,
    };

    onSave(updatedRecord);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 font-['Inter',sans-serif]"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="p-6 pb-4 border-b border-slate-100 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-800 tracking-tight">
              Edit HR Account
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              Update account details, access and posting limits.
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

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-600 font-normal">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* HR Full Name */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                HR Full Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, name: e.target.value }))
                }
                placeholder="Rahul Verma"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
              />
            </div>

            {/* Work Email */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, email: e.target.value }))
                }
                placeholder="rahul.verma@hireshala.in"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
              />
            </div>

            {/* Mobile No. */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                Mobile No.
              </label>
              <input
                type="text"
                required
                value={formData.mobile}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, mobile: e.target.value }))
                }
                placeholder="98123 45670"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
              />
            </div>

            {/* Account Status */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                Account Status
              </label>
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, status: e.target.value }))
                }
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] transition-all bg-white cursor-pointer"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Role / Designation */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                Role / Designation
              </label>
              <input
                type="text"
                value={formData.role}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, role: e.target.value }))
                }
                placeholder="Talent Acquisition HR"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
              />
            </div>

            {/* HR ID */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                HR ID
              </label>
              <input
                type="text"
                value={formData.hrId}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, hrId: e.target.value }))
                }
                placeholder="HR-1025"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all font-mono"
              />
            </div>

            {/* Job Posting Limit */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                Job Posting Limit
              </label>
              <input
                type="number"
                min="1"
                value={formData.jobPostingLimit}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    jobPostingLimit: e.target.value,
                  }))
                }
                placeholder="20"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all"
              />
            </div>

            {/* Portal Expiry Date - Selectable */}
            <div>
              <label className="text-xs font-normal text-slate-600 block mb-1.5">
                Portal Expiry Date
              </label>
              <div className="relative">
                <select
                  defaultValue="12"
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === "custom") return;
                    const months = Number(val);
                    const d = new Date();
                    d.setMonth(d.getMonth() + months);
                    setFormData((p) => ({
                      ...p,
                      portalExpiry: d.toISOString().slice(0, 10),
                    }));
                  }}
                  className="w-full h-11 pl-3.5 pr-9 rounded-lg border border-slate-200 text-xs text-slate-700 font-normal outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all cursor-pointer bg-white appearance-none"
                >
                  <option value="1">1 Month (Valid for 30 days)</option>
                  <option value="3">3 Months (Valid for 90 days)</option>
                  <option value="6">6 Months (Valid for 180 days)</option>
                  <option value="12">1 Year (Valid for 365 days)</option>
                  <option value="24">2 Years Validity</option>
                  <option value="120">Lifetime / No Expiry</option>
                  <option value="custom">Custom Date (Pick from calendar)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-normal mt-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#005DF6]" />
                <span>
                  Current Expiry:{" "}
                  <strong className="font-medium text-slate-700">
                    {formData.portalExpiry || "2026-12-31"}
                  </strong>
                </span>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2.5">
            {onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(hr);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-normal text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/80 border border-rose-200/80 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Account</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg border border-slate-200 text-xs font-normal text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#005DF6] hover:bg-[#004ECC] text-white text-xs font-normal shadow-xs transition-all cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
});

export default EditHrModal;
