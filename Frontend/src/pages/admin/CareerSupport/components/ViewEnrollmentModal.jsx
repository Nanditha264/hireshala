import React, { useState } from "react";
import { X, User, Phone, Mail, Calendar, Clock, Award, Compass, CheckCircle2, AlertCircle } from "lucide-react";

export default function ViewEnrollmentModal({
  enrollment,
  isOpen,
  onClose,
  onUpdateStatus,
}) {
  if (!isOpen || !enrollment) return null;

  const [currentStatus, setCurrentStatus] = useState(enrollment.status || "Active");
  const [internalNote, setInternalNote] = useState("");

  const handleStatusToggle = (newStatus) => {
    setCurrentStatus(newStatus);
    if (onUpdateStatus) {
      onUpdateStatus(enrollment.uniqueId || enrollment.id, newStatus);
    }
  };

  const isExpired = currentStatus === "Expired";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto">
      {/* Backdrop click to close */}
      <div className="fixed inset-0 cursor-default" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#165DF5] flex items-center justify-center font-bold text-base border border-[#D0E2FF]">
              {enrollment.name ? enrollment.name.charAt(0) : "U"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#0F172A]">
                  {enrollment.name}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 font-semibold">
                  {enrollment.uniqueId}
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Career Support Mentorship Enrollment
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

        {/* MODAL BODY */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5">
          {/* TOP HIGHLIGHT CARD */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Subscription Plan
              </span>
              <span className="text-sm font-bold text-[#0F172A] mt-0.5 block">
                {enrollment.subscriptionPlan}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Enrollment Date
              </span>
              <span className="text-sm font-semibold text-[#0F172A] mt-0.5 block">
                {enrollment.enrollmentDate}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Expiry Date
              </span>
              <span className="text-sm font-semibold text-[#0F172A] mt-0.5 block">
                {enrollment.expiryDate}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Current Status
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold mt-1 ${
                  isExpired
                    ? "bg-red-50 text-red-600 border border-red-200"
                    : "bg-emerald-50 text-emerald-600 border border-emerald-200"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isExpired ? "bg-red-500" : "bg-emerald-500"
                  }`}
                />
                {currentStatus}
              </span>
            </div>
          </div>

          {/* CONTACT & ACADEMICS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* CONTACT DETAILS */}
            <div className="p-4 rounded-xl border border-slate-100 space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Contact Information
              </h4>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Mail size={15} className="text-[#165DF5] shrink-0" />
                <span className="font-medium">{enrollment.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Phone size={15} className="text-[#165DF5] shrink-0" />
                <span className="font-medium">{enrollment.mobile}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Award size={15} className="text-[#165DF5] shrink-0" />
                <span>Plan Value: <strong className="text-slate-900">{enrollment.price || "₹599"}</strong></span>
              </div>
            </div>

            {/* ACADEMIC DETAILS */}
            <div className="p-4 rounded-xl border border-slate-100 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Candidate Profile
              </h4>
              <p className="text-xs text-slate-700">
                <strong className="text-slate-900">College:</strong> {enrollment.college || "Delhi Technological University"}
              </p>
              <p className="text-xs text-slate-700">
                <strong className="text-slate-900">Branch:</strong> {enrollment.branch || "Computer Science"} ({enrollment.degree || "B.Tech"})
              </p>
              <p className="text-xs text-slate-700">
                <strong className="text-slate-900">Batch / Passing Year:</strong> {enrollment.yearOfPassing || "2025"}
              </p>
            </div>
          </div>

          {/* MENTORSHIP GOALS & SESSIONS */}
          <div className="p-4 rounded-xl border border-slate-100 bg-[#FAFBFD] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Career Guidance Needs & Goals
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-200/80">
              &ldquo;{enrollment.goals || "Looking for structured mentorship for tech interviews, resume reviews, and internship hunting."}&rdquo;
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <span className="text-[11px] text-slate-500 font-medium block">
                  Assigned Mentor
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {enrollment.assignedMentor || "Senior Industry Mentor @ Hireshala"}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 font-medium block">
                  Upcoming Session / Status
                </span>
                <span className="text-xs font-semibold text-[#165DF5]">
                  {enrollment.nextSession || "1-on-1 Consultation Scheduled"}
                </span>
              </div>
            </div>
          </div>

          {/* ADMIN STATUS CONTROL */}
          <div className="p-4 rounded-xl border border-slate-200 space-y-2">
            <h4 className="text-xs font-bold text-slate-800">
              Subscription Status Control
            </h4>
            <p className="text-xs text-slate-500">
              Update the active state for this candidate&apos;s career support enrollment.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleStatusToggle("Active")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  !isExpired
                    ? "bg-[#165DF5] text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Set as Active
              </button>
              <button
                type="button"
                onClick={() => handleStatusToggle("Expired")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isExpired
                    ? "bg-red-600 text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                }`}
              >
                Set as Expired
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
