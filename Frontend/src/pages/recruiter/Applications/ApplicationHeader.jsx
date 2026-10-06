import React from "react";
import { Link } from "react-router-dom";
import { Plus, Sparkles } from "lucide-react";

const ApplicationHeader = ({
  title = "Applications",
  subtitle = "Review and manage candidates who applied to your opportunities.",
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            {title}
          </h1>
        </div>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-2xl">
          {subtitle}
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          to="/recruiter/post-job"
          className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium shadow-xs transition-colors cursor-pointer"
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
