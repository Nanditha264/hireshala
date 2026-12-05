import { memo, useState } from "react";
import { Ban, ShieldCheck, CheckCircle2 } from "lucide-react";

const BlockUserModal = memo(function BlockUserModal({
  isOpen,
  user,
  onClose,
  onConfirm,
}) {
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");

  if (!isOpen || !user) return null;

  const isCurrentlyBlocked = Boolean(user.isBlocked || user.status === "Blocked");

  const handleAction = () => {
    if (!isCurrentlyBlocked && !reason.trim()) {
      setError("Please provide a reason for blocking this account.");
      return;
    }
    const targetId = user.id ?? user._id ?? user.uniqueId;
    onConfirm(targetId, !isCurrentlyBlocked, reason.trim(), user);
    setReason("");
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4 font-['Inter',sans-serif] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${isCurrentlyBlocked
                ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                : "bg-rose-50 border-rose-100 text-rose-600"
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
            <label htmlFor="block-user-reason" className="block text-[11px] font-medium text-slate-700 mb-1">
              Reason for blocking <span className="text-rose-500 font-bold">*</span>
            </label>
            <input
              id="block-user-reason"
              type="text"
              required
              value={reason}
              onChange={(e) => {
                setReason(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g. Inappropriate behavior, fake details, requested"
              className={`w-full h-9 px-3 rounded-lg border bg-white text-xs text-slate-700 placeholder:text-slate-400 outline-none transition-all ${
                error
                  ? "border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-200"
                  : "border-slate-200 hover:border-slate-300 focus:border-[#0A58D0] focus:ring-1 focus:ring-[#0A58D0]/15"
              }`}
            />
            {error && (
              <p className="text-[11px] text-rose-500 mt-1 font-normal">
                {error}
              </p>
            )}
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => {
              setReason("");
              setError("");
              onClose();
            }}
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-normal text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleAction}
            className={`px-4 py-2 rounded-lg text-white text-xs font-normal shadow-xs hover:shadow transition-all cursor-pointer inline-flex items-center gap-1.5 ${isCurrentlyBlocked
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-rose-600 hover:bg-rose-700"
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
