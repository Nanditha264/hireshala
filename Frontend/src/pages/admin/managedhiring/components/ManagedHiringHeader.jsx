import React, { memo } from "react";
import { Download, Plus } from "lucide-react";

const ManagedHiringHeader = memo(function ManagedHiringHeader({
  onAddHr,
  onExport,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      {/* Title & Category Area */}
      <div>
        <span className="text-[11px] font-normal text-slate-400 uppercase tracking-wider block mb-0.5">
          HIRING OPERATIONS
        </span>
        <h1 className="text-xl sm:text-2xl font-semibold text-slate-800 tracking-tight">
          Managed Hiring
        </h1>
        <p className="text-xs text-slate-500 font-normal mt-0.5">
          Track HR performance, application demand and interview progress.
        </p>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onExport}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 rounded-lg text-xs font-medium text-slate-700 shadow-2xs transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-slate-500" />
          <span>Export HR Data</span>
        </button>

        <button
          type="button"
          onClick={onAddHr}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#005DF6] hover:bg-[#004ECC] text-white rounded-lg text-xs font-medium shadow-xs hover:shadow transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-white" />
          <span>Add HR Account</span>
        </button>
      </div>
    </div>
  );
});

export default ManagedHiringHeader;
