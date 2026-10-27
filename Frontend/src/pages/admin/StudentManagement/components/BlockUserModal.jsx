import React, { memo, useState } from "react";
import { Ban, ShieldCheck, CheckCircle2 } from "lucide-react";

const BlockUserModal = memo(function BlockUserModal({
  isOpen,
  user,
  onClose,
  onConfirm,
}) {
  const [reason, setReason] = useState("");

  if (!isOpen || !user) return null;

  const isCurrentlyBlocked = Boolean(user.isBlocked || user.status === "Blocked");

  const handleAction = () => {
    onConfirm(user.id, !isCurrentlyBlocked, reason);
    setReason("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4 font-['Inter',sans-serif] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${
              isCurrentlyBlocked
                ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                : "bg-amber-50 border-amber-100 text-amber-600"
            }`}
          >
            {isCurrentlyBlocked ? (
              <ShieldCheck className="w-5 h-5" />
            ) : (
              <Ban className="w-5 h-5" />
            )}
          </div>
          <div>
            <h3 className="text-base font-medium text-slate-800 tracking-tight">
              {isCurrentlyBlocked
                ? "Unblock Candidate Account"
                : "Block Candidate Account"}
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              {isCurrentlyBlocked
                ? "Restore account access and job application permissions."
                : "Restrict candidate from logging in and applying to jobs."}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed font-normal">
          {isCurrentlyBlocked ? (
            <>
              Are you sure you want to unblock{" "}
              <span className="font-medium text-slate-800">{user.name}</span>{" "}
              <span className="text-[#0A58D0] font-mono">({user.uniqueId})</span>? The student will immediately regain access to their account and job listings.
            </>
          ) : (
            <>
              Are you sure you want to block{" "}
              <span className="font-medium text-slate-800">{user.name}</span>{" "}
              <span className="text-[#0A58D0] font-mono">({user.uniqueId})</span>? The student's account status will be changed to <strong className="text-rose-600 font-medium">Blocked</strong> and active sessions will be terminated.
            </>
          )}
        </p>

        {!isCurrentlyBlocked && (
          <div>
            <label className="block text-[11px] font-normal text-slate-600 mb-1">
              Reason for blocking (optional)
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Inappropriate behavior, fake details, requested"
              className="w-full h-8.5 px-3 rounded-lg border border-slate-200 bg-white text-xs text-slate-700 placeholder:text-slate-400 outline-none hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15"
            />
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-normal text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleAction}
            className={`px-4 py-2 rounded-lg text-white text-xs font-normal shadow-xs hover:shadow transition-all cursor-pointer inline-flex items-center gap-1.5 ${
              isCurrentlyBlocked
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-amber-600 hover:bg-amber-700"
            }`}
          >
            {isCurrentlyBlocked ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Unblock Account</span>
              </>
            ) : (
              <>
                <Ban className="w-3.5 h-3.5" />
                <span>Block Account</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
});

export default BlockUserModal;
