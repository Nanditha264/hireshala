import React, { memo } from "react";
import { Download, Plus } from "lucide-react";

const ManagedHiringHeader = memo(function ManagedHiringHeader({
  onAddHr,
  onExport,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Managed Hiring
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Monitor HR team performance, manage accounts, and track hiring conversions.
        </p>
      </div>

      <button
        type="button"
        onClick={onAddHr}
        className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs sm:text-sm font-semibold shadow-xs hover:shadow transition-all cursor-pointer self-start sm:self-auto"
      >
        <Plus className="w-4 h-4 text-white" />
        <span>Add HR Account</span>
      </button>
    </div>
  );
});

export default ManagedHiringHeader;
