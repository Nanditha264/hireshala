import { useState, useEffect } from "react";
import { X, Calendar, ChevronDown, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

const JOINING_STATUS_OPTIONS = [
  "Joining Pending",
  "Offer Accepted",
  "Joined",
  "Not Joined",
  "Offer Declined",
];

const JoiningModal = ({ isOpen, onClose, candidate, onConfirmJoining }) => {
  const [joiningStatus, setJoiningStatus] = useState("Joining Pending");
  const [joiningDate, setJoiningDate] = useState("");
  const [workMode, setWorkMode] = useState("In-Office");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (candidate) {
      const initialStatus =
        candidate.joiningStatus ||
        (JOINING_STATUS_OPTIONS.includes(candidate.status)
          ? candidate.status
          : "Joining Pending");

      setJoiningStatus(initialStatus);
      setJoiningDate(candidate.joiningDate || new Date().toISOString().split("T")[0]);
      setWorkMode(candidate.workMode || "In-Office");
      setNotes(candidate.notes || "");
    }
  }, [candidate]);

  if (!isOpen || !candidate) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onConfirmJoining) {
      onConfirmJoining(candidate, {
        joiningStatus,
        joiningDate,
        workMode,
        notes,
      });
    } else {
      toast.success(`Status updated for ${candidate.name}!`);
    }
    onClose();
  };

  const candidateInitial = candidate?.name
    ? candidate.name.trim().charAt(0).toUpperCase()
    : "C";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full border border-slate-200/80 shadow-xl overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Update Candidate Status
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Update candidate post-hiring and onboarding status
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
          {/* Candidate Card Summary matching user screenshot */}
          <div className="flex items-center gap-3 p-3.5 bg-slate-50/80 rounded-xl border border-slate-200/80">
            <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-lg shrink-0">
              {candidateInitial}
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-sm sm:text-base font-bold text-slate-900 truncate">
                {candidate.name}
              </h4>
              <p className="text-xs text-slate-500 truncate">
                {candidate.role || "Software Developer"}
              </p>
            </div>
          </div>

          {/* JOINING STATUS Dropdown matching screenshot */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 tracking-wider uppercase mb-1.5">
              JOINING STATUS
            </label>
            <div className="relative">
              <select
                value={joiningStatus}
                onChange={(e) => setJoiningStatus(e.target.value)}
                className="w-full h-10 px-3.5 pr-9 text-xs sm:text-sm font-medium text-slate-800 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 appearance-none cursor-pointer transition-colors"
              >
                {JOINING_STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Expected Joining Date */}
         

          {/* Work Mode */}
          

          {/* Onboarding Notes */}
         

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
              <span>Update Status</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JoiningModal;
