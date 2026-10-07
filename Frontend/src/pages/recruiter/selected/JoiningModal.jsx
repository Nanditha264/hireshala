import { useState } from "react";
import { X, Calendar, MapPin, Briefcase, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

const JoiningModal = ({ isOpen, onClose, candidate, onConfirmJoining }) => {
  const [joiningDate, setJoiningDate] = useState("2026-10-15");
  const [workMode, setWorkMode] = useState("In-Office");
  const [notes, setNotes] = useState("");

  if (!isOpen || !candidate) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onConfirmJoining) {
      onConfirmJoining(candidate, { joiningDate, workMode, notes });
    } else {
      toast.success(`Joining confirmed for ${candidate.name}!`);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200/80 shadow-xl overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Candidate Joining Details
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Confirm onboarding & joining information
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Candidate Card Summary */}
          <div className="p-3.5 bg-slate-50/70 rounded-xl border border-slate-200/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">
                {candidate.name}
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                • Selected
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <Briefcase size={12} className="text-slate-400" />
                {candidate.role} ({candidate.department})
              </span>
              <span className="font-semibold text-slate-800">
                {candidate.salary}
              </span>
            </div>
          </div>

          {/* Joining Date Field */}
          <div>
            <label
              htmlFor="joiningDate"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Expected Joining Date
            </label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="joiningDate"
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                required
                className="w-full h-9.5 pl-9 pr-3 text-xs text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Work Mode */}
          <div>
            <label
              htmlFor="workMode"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Work Mode
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                id="workMode"
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                className="w-full h-9.5 pl-9 pr-3 text-xs text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors cursor-pointer"
              >
                <option value="In-Office">In-Office</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          {/* Onboarding Notes */}
          <div>
            <label
              htmlFor="notes"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Notes / Instructions (Optional)
            </label>
            <textarea
              id="notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="E.g. Send offer letter, laptop setup required..."
              className="w-full p-2.5 text-xs text-slate-800 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/70 rounded-lg transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4.5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              <CheckCircle2 size={13} />
              <span>Confirm Joining</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JoiningModal;
