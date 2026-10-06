import React from "react";
import { Link } from "react-router-dom";
import { UserCheck, FileText, ArrowRight } from "lucide-react";

const ShortlistedHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Shortlisted Candidates
          </h1>

        </div>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-2xl">
          Manage candidates selected for the next stage.


        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          to="/recruiter/applications"
          className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-blue-600 text-xs sm:text-sm font-medium transition-all shadow-xs cursor-pointer"
        >
          <FileText className="w-4 h-4 text-slate-400" />
          <span>All Applications</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export { ShortlistedHeader };
export default ShortlistedHeader;
