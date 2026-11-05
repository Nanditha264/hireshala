import React, { memo } from "react";
import { AlertTriangle, Trash2 } from "lucide-react";

const DeleteHrModal = memo(function DeleteHrModal({
  isOpen,
  hr,
  onClose,
  onConfirm,
}) {
  if (!isOpen || !hr) return null;

  const isMultiple = Array.isArray(hr);
  const count = isMultiple ? hr.length : 1;
  const hrName = isMultiple
    ? `${count} selected HR accounts`
    : `${hr.name} (${hr.hrId})`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200 font-['Inter',sans-serif]">
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-800">
              {isMultiple ? "Delete Selected HR Accounts" : "Delete HR Account"}
            </h3>
            <p className="text-xs text-slate-500 font-normal mt-0.5">
              This action cannot be undone.
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed font-normal">
          Are you sure you want to delete{" "}
          <span className="font-medium text-slate-700">{hrName}</span>? All
          assigned applications and records will be retained in history.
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
              if (isMultiple) {
                const ids = hr.map((item) =>
                  typeof item === "object" ? item.id : item
                );
                onConfirm(ids);
              } else {
                onConfirm(hr.id);
              }
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-normal shadow-xs transition-all cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isMultiple ? `Delete ${count} Accounts` : "Delete Account"}</span>
          </button>
        </div>
      </div>
    </div>
  );
});

export default DeleteHrModal;

