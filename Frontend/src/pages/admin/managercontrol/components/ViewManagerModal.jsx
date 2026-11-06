import React from "react";
import { X } from "lucide-react";

export default function ViewManagerModal({
  isOpen,
  onClose,
  manager,
  hrAccounts = [],
  onEditManager,
  onBlockManager,
  onDeleteManager,
  onViewHr,
}) {
  if (!isOpen || !manager) return null;

  const assignedHrs = hrAccounts.filter((h) => h.assignedManagerId === manager.id);
  const assignedCount = assignedHrs.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Manager Account Details
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 font-['Inter',sans-serif]">
          {/* Section 1: Manager Information Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Manager Name
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {manager.name}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Manager ID
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                {manager.id}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Status
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {manager.status}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Email ID
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 break-all">
                {manager.email}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Mobile Number
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                {manager.mobile}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Account Created
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {manager.accountCreated}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Expiry Date
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {manager.expiryDate || "No expiry"}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100 sm:col-span-2">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                Last Activity
              </span>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {manager.lastActive}
              </p>
            </div>
          </div>

          {/* Section 2: Assigned HR Performance */}
          <div>
            <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 mb-3">
              Assigned HR Performance
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Assigned HRs
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {assignedCount}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Total Applications
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {manager.totalApplications}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Applications Today
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {manager.today}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  This Month
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {manager.thisMonth}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-100">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1">
                  This Year
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 font-mono">
                  {manager.thisYear}
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Assigned HR List */}
          <div>
            <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 mb-3">
              Assigned HR List
            </h4>
            {assignedHrs.length === 0 ? (
              <div className="p-6 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                No HR accounts currently assigned to this manager.
              </div>
            ) : (
              <div className="rounded-xl border border-slate-100 divide-y divide-slate-100 overflow-hidden">
                {assignedHrs.map((hr) => (
                  <div
                    key={hr.id}
                    className="p-3.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors"
                  >
                    <div>
                      <h5 className="text-xs sm:text-[13px] font-bold text-slate-900">
                        {hr.name}
                      </h5>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                        {hr.id} · {hr.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onViewHr?.(hr)}
                      className="text-blue-600 hover:text-blue-800 font-semibold text-xs transition-colors cursor-pointer"
                    >
                      View HR
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEditManager?.(manager);
            }}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 transition-colors cursor-pointer"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onBlockManager?.(manager)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
          >
            {manager.status === "Active" ? "Block" : "Unblock"}
          </button>
          <button
            type="button"
            onClick={() => onDeleteManager?.(manager)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
