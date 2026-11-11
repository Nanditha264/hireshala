import { useState } from "react";
import { X, Mail, Phone, Award } from "lucide-react";

export default function CandidateDetailModal({
  candidate,
  isOpen,
  onClose,
  onUpdateStatus,
}) {
  const candidateKey = candidate ? `${candidate.uniqueId || candidate.id}-${candidate.status}` : null;
  const [prevCandidateKey, setPrevCandidateKey] = useState(null);
  const [currentStatus, setCurrentStatus] = useState(candidate?.status || "Pending");

  if (candidateKey && candidateKey !== prevCandidateKey) {
    setPrevCandidateKey(candidateKey);
    setCurrentStatus(candidate?.status || "Pending");
  }

  if (!isOpen || !candidate) return null;

  const handleStatusChange = (newStatus) => {
    setCurrentStatus(newStatus);
    if (onUpdateStatus) {
      onUpdateStatus(candidate.uniqueId || candidate.id, newStatus);
    }
  };

  const getStatusBadge = (st) => {
    switch (st) {
      case "Selected":
        return "bg-emerald-50 text-emerald-600 border border-emerald-200";
      case "Pending":
        return "bg-amber-50 text-amber-600 border border-amber-200";
      case "Refund":
        return "bg-red-50 text-red-600 border border-red-200";
      default:
        return "bg-slate-100 text-slate-600 border border-slate-200";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="fixed inset-0 cursor-default" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#165DF5] flex items-center justify-center font-bold text-base border border-[#D0E2FF]">
              {candidate.name ? candidate.name.charAt(0) : "C"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#0F172A]">
                  {candidate.name}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 font-semibold">
                  {candidate.uniqueId}
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                ₹10,000 Internship Program Enrollment
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-all cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5">
          {/* TOP HIGHLIGHT CARD */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Internship Profile
              </span>
              <span className="text-sm font-bold text-[#0F172A] mt-0.5 block">
                {candidate.internshipProfile}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Enrollment Date
              </span>
              <span className="text-sm font-semibold text-[#0F172A] mt-0.5 block">
                {candidate.enrollmentDate}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Time Cycle
              </span>
              <span
                className={`text-sm font-semibold mt-0.5 block ${
                  currentStatus === "Selected" || currentStatus === "Refund"
                    ? "text-slate-600"
                    : String(candidate.timeCycle).includes("-") ||
                      parseInt(candidate.timeCycle, 10) <= 7
                    ? "text-rose-600 font-bold"
                    : "text-[#165DF5]"
                }`}
              >
                {currentStatus === "Selected" || currentStatus === "Refund"
                  ? "Close"
                  : candidate.timeCycle}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Status
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold mt-1 ${getStatusBadge(
                  currentStatus
                )}`}
              >
                {currentStatus}
              </span>
            </div>
          </div>

          {/* CONTACT & PROGRAM DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-100 space-y-2.5">
              <h4 className="text-xs font-semibold text-slate-500 mb-2">
                Contact Information
              </h4>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Mail size={15} className="text-[#165DF5] shrink-0" />
                <span className="font-medium">{candidate.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Phone size={15} className="text-[#165DF5] shrink-0" />
                <span className="font-medium">{candidate.mobile}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Award size={15} className="text-[#165DF5] shrink-0" />
                <span>Program Fee: <strong className="text-slate-900">{candidate.feePaid || "₹10,000"}</strong></span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 space-y-2">
              <h4 className="text-xs font-semibold text-slate-500 mb-2">
                Candidate Profile
              </h4>
              <p className="text-xs text-slate-700">
                <strong className="text-slate-900">College:</strong> {candidate.college || "Delhi Technological University"}
              </p>
              <p className="text-xs text-slate-700">
                <strong className="text-slate-900">Branch:</strong> {candidate.branch || "Engineering / Management"}
              </p>
              <p className="text-xs text-slate-700">
                <strong className="text-slate-900">Batch / Passing Year:</strong> {candidate.yearOfPassing || "2025"}
              </p>
            </div>
          </div>

          {/* MENTOR DETAILS */}
          <div className="p-4 rounded-xl border border-slate-100 bg-[#FAFBFD] space-y-2">
            <h4 className="text-xs font-semibold text-slate-500">
              Assigned Industry Mentor
            </h4>
            <p className="text-xs font-semibold text-slate-800">
              {candidate.mentor || "Senior Industry Mentor @ Hireshala"}
            </p>
          </div>

          {/* STATUS UPDATE ACTION BUTTONS */}
          <div className="p-4 rounded-xl border border-slate-200 space-y-2">
            <h4 className="text-xs font-bold text-slate-800">
              Update Candidate Program Status
            </h4>
            <div className="flex items-center gap-2 pt-1 flex-wrap">
              <button
                type="button"
                onClick={() => handleStatusChange("Selected")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  currentStatus === "Selected"
                    ? "bg-[#059669] text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Mark as Selected
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange("Pending")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  currentStatus === "Pending"
                    ? "bg-[#D97706] text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Mark as Pending
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange("Refund")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  currentStatus === "Refund"
                    ? "bg-[#DC2626] text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Mark as Refund
              </button>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#165DF5] text-white hover:bg-[#1249C7] transition-all cursor-pointer shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
