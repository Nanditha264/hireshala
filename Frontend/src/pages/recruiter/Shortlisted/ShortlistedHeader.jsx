import React from "react";
import { Link } from "react-router-dom";
import { UserCheck, FileText, ArrowRight } from "lucide-react";

const ShortlistedHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Shortlisted Candidates
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-[#D97706] border border-amber-200/80">
            <UserCheck className="w-3.5 h-3.5 text-[#D97706]" />
            Priority Queue
          </span>
        </div>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-2xl">
          Review top-tier candidates selected for upcoming interviews and next hiring steps.
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          to="/recruiter/applications"
          className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#003996] text-xs sm:text-sm font-semibold transition-all shadow-2xs cursor-pointer"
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
