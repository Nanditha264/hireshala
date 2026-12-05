import { X } from "lucide-react";

export default function EditRecruiterProfileModal({
  isOpen,
  onClose,
  profileForm,
  setProfileForm,
  onSave,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] font-['Inter',sans-serif]">
      <div className="relative w-full max-w-xl bg-white rounded-xl shadow-xl border border-slate-200/80 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
          <h3 className="text-base font-semibold text-slate-800">Edit Recruiter Profile</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            <X size={17} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={onSave} className="p-5 space-y-3">
          {/* Row 1: First Name & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="recruiter-first-name" className="block text-xs font-medium text-slate-600 mb-1">First Name</label>
              <input
                id="recruiter-first-name"
                type="text"
                required
                value={profileForm.firstName}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, firstName: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
            <div>
              <label htmlFor="recruiter-last-name" className="block text-xs font-medium text-slate-600 mb-1">Last Name</label>
              <input
                id="recruiter-last-name"
                type="text"
                required
                value={profileForm.lastName}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, lastName: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
          </div>

          {/* Row 2: Work Email & Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="recruiter-work-email" className="block text-xs font-medium text-slate-600 mb-1">Work Email</label>
              <input
                id="recruiter-work-email"
                type="email"
                required
                value={profileForm.workEmail}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, workEmail: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
            <div>
              <label htmlFor="recruiter-phone-number" className="block text-xs font-medium text-slate-600 mb-1">Phone Number</label>
              <input
                id="recruiter-phone-number"
                type="text"
                required
                value={profileForm.phone}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
          </div>

          {/* Row 3: WhatsApp Number & Designation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="recruiter-whatsapp-number" className="block text-xs font-medium text-slate-600 mb-1">WhatsApp Number</label>
              <input
                id="recruiter-whatsapp-number"
                type="text"
                value={profileForm.whatsapp}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, whatsapp: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
            <div>
              <label htmlFor="recruiter-designation" className="block text-xs font-medium text-slate-600 mb-1">Designation</label>
              <input
                id="recruiter-designation"
                type="text"
                value={profileForm.designation}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, designation: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
          </div>

          {/* Row 4: Employee ID & Work Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="recruiter-employee-id" className="block text-xs font-medium text-slate-600 mb-1">Employee ID</label>
              <input
                id="recruiter-employee-id"
                type="text"
                value={profileForm.employeeId}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, employeeId: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
            <div>
              <label htmlFor="recruiter-work-location" className="block text-xs font-medium text-slate-600 mb-1">Work Location</label>
              <input
                id="recruiter-work-location"
                type="text"
                value={profileForm.location}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, location: e.target.value }))
                }
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
              />
            </div>
          </div>

          {/* Row 5: LinkedIn Profile URL */}
          <div>
            <label htmlFor="recruiter-linkedin-url" className="block text-xs font-medium text-slate-600 mb-1">LinkedIn Profile URL</label>
            <input
              id="recruiter-linkedin-url"
              type="text"
              value={profileForm.linkedinUrl}
              onChange={(e) =>
                setProfileForm((prev) => ({ ...prev, linkedinUrl: e.target.value }))
              }
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none text-slate-700 font-normal"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-normal text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4.5 py-2 text-xs font-medium text-white bg-[#0066FF] hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

