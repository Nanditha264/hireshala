import React, { memo } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";

const DeleteUserModal = memo(function DeleteUserModal({
  isOpen,
  user,
  onClose,
  onConfirm,
}) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 space-y-4 font-['Inter',sans-serif] animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-medium text-slate-800 tracking-tight">
              Delete Candidate Account
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              This action cannot be undone.
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed font-normal">
          Are you sure you want to permanently delete{" "}
          <span className="font-medium text-slate-800">{user.name}</span>{" "}
          <span className="text-[#0A58D0] font-mono">({user.uniqueId})</span>? All profile data, application history, and preferences will be permanently erased.
        </p>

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
            onClick={() => {
              const targetId = user.id ?? user._id ?? user.uniqueId;
              onConfirm(targetId, user);
              onClose();
            }}
            className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-normal shadow-xs hover:shadow transition-all cursor-pointer inline-flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Account</span>
          </button>
        </div>
      </div>
    </div>
  );
});

export default DeleteUserModal;
