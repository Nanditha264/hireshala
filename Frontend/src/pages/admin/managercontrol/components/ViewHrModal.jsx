import React from "react";
import { X } from "lucide-react";

export default function ViewHrModal({
  isOpen,
  onClose,
  hrAccount,
  onManageAssignment,
}) {
  if (!isOpen || !hrAccount) return null;

  const currentManagerDisplay = hrAccount.assignedManagerId
    ? `${hrAccount.assignedManagerName} (${hrAccount.assignedManagerId})`
    : "Unassigned";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150 font-['Inter',sans-serif]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Recruiter Details
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Section 1: Recruiter Info Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Recruiter Name
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {hrAccount.name}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Unique HR ID
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                {hrAccount.id}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Account Status
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {hrAccount.status}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Email ID
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 break-all">
                {hrAccount.email}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Mobile Number
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                {hrAccount.mobile}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Account Created
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {hrAccount.created}
              </p>
            </div>
          </div>

          {/* Section 2: Recruiter Activity – All Time */}
          <div>
            <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 mb-3">
              Recruiter Activity – All Time
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Total Jobs Posted
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {hrAccount.totalJobsPosted || "18"}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Total Applications Received
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {hrAccount.allTime}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Interviews Completed
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {hrAccount.interviewsCompleted || "142"}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Candidates Selected
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {hrAccount.candidatesSelected || "38"}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Applications Today
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {hrAccount.applicationsToday}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Applications This Month
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {hrAccount.thisMonth}
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Manager Assignment */}
          <div>
            <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 mb-3">
              Manager Assignment
            </h4>
            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 mb-3">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Current Manager
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {currentManagerDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onManageAssignment?.(hrAccount);
              }}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              Manage Assignment
            </button>
          </div>

          {/* Section 4: Assignment History */}
          <div>
            <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 mb-3">
              Assignment History
            </h4>
            <div className="p-3.5 rounded-xl border border-slate-100 flex items-center justify-between hover:bg-slate-50/60 transition-colors">
              <div>
                <h5 className="text-xs sm:text-[13px] font-bold text-slate-900">
                  {hrAccount.assignedManagerName || "Unassigned"}
                </h5>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Admin · {hrAccount.created}
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Recorded
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end bg-white">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
