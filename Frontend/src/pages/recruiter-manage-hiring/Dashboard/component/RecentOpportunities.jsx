import React, { memo } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Briefcase,
  Plus,
} from "lucide-react";
import OpportunityCard from "./OpportunityCard";

const RecentOpportunities = ({
  opportunities = [],
  loading = false,
  onApplications,
  onClose,
  onDelete,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = location.pathname.startsWith("/premium-hr-recruiter")
    ? "/premium-hr-recruiter"
    : "/recruiter-manage-hiring";

  const filteredList = opportunities.slice(0, 10);

  return (
    <div className="flex flex-col gap-3.5 w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-slate-900 tracking-tight">
            Recent Jobs &amp; Internships
          </h2>
        </div>

        {/* View All Button */}
        <div className="shrink-0">
          <button
            type="button"
onClick={() => navigate(`${basePath}/jobs`)}
            className="border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-600 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <span>View All Listings</span>
            <ArrowUpRight size={13} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* List of Opportunities */}
      <div className="flex flex-col gap-3.5">
        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="border border-slate-100 rounded-2xl p-5 bg-slate-50/60 animate-pulse flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-200 rounded-xl" />
                  <div className="flex flex-col gap-2 flex-1">
                    <div className="h-5 bg-slate-200 rounded w-1/3" />
                    <div className="h-4 bg-slate-200 rounded w-1/4" />
                  </div>
                </div>
                <div className="h-3 bg-slate-200 rounded w-1/2 mt-1" />
              </div>
            ))}
          </div>
        ) : filteredList.length === 0 ? (
          <div className="text-center py-12 px-4 bg-slate-50/70 rounded-xl border border-dashed border-slate-200 flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center">
              <Briefcase size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                No recent opportunities in this category
              </p>
              <p className="text-xs text-slate-500 max-w-sm mt-1">
                You haven't posted any listings for this tab yet. Start attracting talented applicants today.
              </p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <button
                type="button"
onClick={() => navigate(`${basePath}/job-post`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium shadow-xs transition-colors cursor-pointer active:scale-95"
              >
                <Plus size={14} />
                <span>Post Job</span>
              </button>
              <button
                type="button"
onClick={() => navigate(`${basePath}/internship-post`)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-medium shadow-2xs transition-colors cursor-pointer active:scale-95"
              >
                <Plus size={14} />
                <span>Post Internship</span>
              </button>
            </div>
          </div>
        ) : (
          filteredList.map((item) => (
            <OpportunityCard
              key={item.id}
              item={item}
              onApplications={onApplications}
              onClose={onClose}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default memo(RecentOpportunities);
