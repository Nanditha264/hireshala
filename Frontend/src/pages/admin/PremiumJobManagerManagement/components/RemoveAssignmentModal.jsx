import { useState } from "react";
import { X, Loader2 } from "lucide-react";

export default function RemoveAssignmentModal({
  isOpen,
  onClose,
  hrAccount,
  onConfirmRemove,
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !hrAccount) return null;

  const managerDisplay = hrAccount.assignedManagerId
    ? `${hrAccount.assignedManagerName || "Manager"} (${hrAccount.assignedManagerId})`
    : "manager";
  const hrDisplay = `${hrAccount.name} (${hrAccount.id})`;

  const handleConfirm = async () => {
    try {
      setIsSubmitting(true);
      await onConfirmRemove(hrAccount);
      onClose();
    } catch (err) {
      console.error("Failed to unassign HR:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150 font-['Inter',sans-serif]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Remove Manager Assignment
          </h3>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body Warning Box */}
        <div className="p-6">
          <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-4 sm:p-5 text-xs sm:text-[13.5px] text-slate-800 leading-relaxed">
            Remove <strong className="font-bold text-slate-900">{managerDisplay}</strong> from{" "}
            <strong className="font-bold text-slate-900">{hrDisplay}</strong>? The HR
            account remains active and becomes unassigned.
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-3 bg-white">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer border border-rose-200 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 size={14} className="animate-spin text-rose-700" />}
            <span>{isSubmitting ? "Removing..." : "Remove Assignment"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

