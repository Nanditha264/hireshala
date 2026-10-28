import React from "react";
import { RotateCcw, Download } from "lucide-react";

export default function SelectionTrackerHeader({ onResetFilters, onExportCsv }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Student Selection Tracker
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Track student selections across internships, company job postings, and managed hiring.
        </p>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          type="button"
          id="btn-reset-filters"
          onClick={onResetFilters}
          className="h-9 px-3.5 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
          <span>Reset filters</span>
        </button>

        <button
          type="button"
          id="btn-export-csv"
          onClick={onExportCsv}
          className="h-9 px-4 bg-[#0D6EFD] hover:bg-blue-600 text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 transition-all shadow-sm hover:shadow cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-white" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}
