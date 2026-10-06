import React from "react";
import { Link } from "react-router-dom";
import { Plus, Users, Sparkles } from "lucide-react";

const ApplicationHeader = ({
  title = "Applications",
  subtitle = "Review and manage all candidate applications across your active jobs and internships.",
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {title}
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-[#003996] border border-blue-200/70">
            <Sparkles className="w-3 h-3 text-[#005DF6]" />
            Live Candidate Pool
          </span>
        </div>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-2xl">
          {subtitle}
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          to="/recruiter/post-opportunity"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#003996] to-[#005DF6] hover:from-[#002d7a] hover:to-[#004ec4] text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Post Opportunity</span>
        </Link>
      </div>
    </div>
  );
};

export { ApplicationHeader };
export default ApplicationHeader;
