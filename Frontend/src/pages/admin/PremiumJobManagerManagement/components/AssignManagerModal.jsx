import { useState, useMemo } from "react";
import { X, ChevronDown, Loader2 } from "lucide-react";

export default function AssignManagerModal({
  isOpen,
  onClose,
  hrAccount,
  managers = [],
  onSaveAssignment,
}) {
  const activeManagers = useMemo(
    () => managers.filter((m) => m.status === "Active" || m.status === "active"),
    [managers]
  );

  const [prevHrId, setPrevHrId] = useState(null);
  const [selectedManagerId, setSelectedManagerId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (isOpen && hrAccount && hrAccount.id !== prevHrId) {
    setPrevHrId(hrAccount.id);
    setSelectedManagerId(
      hrAccount.assignedManagerId || (activeManagers[0]?.id ?? "")
    );
    setError("");
  } else if (!isOpen && prevHrId !== null) {
    setPrevHrId(null);
  }

  if (!isOpen || !hrAccount) return null;

  const currentManagerDisplay = hrAccount.assignedManagerId
    ? `${hrAccount.assignedManagerName || "Manager"} (${hrAccount.assignedManagerId})`
    : "Unassigned";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const selectedManager = activeManagers.find(
      (m) => m.id === selectedManagerId || m._id === selectedManagerId
    );
    if (!selectedManager) {
      setError("Please select an active manager.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      await onSaveAssignment(
        hrAccount,
        selectedManager.id || selectedManager._id,
        selectedManager.name || selectedManager.fullName
      );
      onClose();
    } catch (err) {
      setError(
        err?.response?.data?.message || err?.message || "Failed to assign manager"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-xl overflow-hidden animate-in zoom-in-95 duration-150 font-['Inter',sans-serif]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Manage HR Assignment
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

        {/* Body Form matching design */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {error && (
            <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          {/* 3 Info Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                HR Name
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {hrAccount.name}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                HR Unique ID
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                {hrAccount.id}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Current Manager
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {currentManagerDisplay}
              </p>
            </div>
          </div>

          {/* Select Manager Dropdown */}
          <div>
            <label htmlFor="assign-mgr-select" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Assign to Manager <span className="text-slate-500">*</span>
            </label>
            <div className="relative">
              <select id="assign-mgr-select"
                value={selectedManagerId}
                disabled={isSubmitting || activeManagers.length === 0}
                onChange={(e) => setSelectedManagerId(e.target.value)}
                className="w-full h-11 appearance-none pl-3.5 pr-10 text-xs sm:text-sm border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer bg-white disabled:bg-slate-50"
              >
                {activeManagers.length === 0 ? (
                  <option value="">No active managers available</option>
                ) : (
                  activeManagers.map((m) => (
                    <option key={m.id || m._id} value={m.id || m._id}>
                      {m.name || m.fullName} ({m.id || m.managerID})
                    </option>
                  ))
                )}
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
            <p className="text-[11px] text-slate-500 mt-1.5">
              Only active manager accounts can be assigned.
            </p>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || activeManagers.length === 0}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-all active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting && <Loader2 size={14} className="animate-spin" />}
              <span>{isSubmitting ? "Saving..." : "Save Assignment"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
