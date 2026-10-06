import React, { memo, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Layers,
  Briefcase,
  GraduationCap,
  Plus,
} from "lucide-react";
import OpportunityCard from "./OpportunityCard";

const RecentOpportunities = ({
  opportunities = [],
  loading,
  onApplications,
  onEdit,
  onClose,
  onReopen,
  onDelete,
}) => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("all"); // "all" | "job" | "internship"

  // Base top 5 recent opportunities
  const recentTop5 = useMemo(() => {
    return (opportunities || []).slice(0, 5);
  }, [opportunities]);

  // Tab counts
  const counts = useMemo(() => {
    const jobs = recentTop5.filter((o) => o.type === "Job").length;
    const internships = recentTop5.filter((o) => o.type === "Internship").length;
    return { all: recentTop5.length, job: jobs, internship: internships };
  }, [recentTop5]);

  // Filtered by tab
  const filteredList = useMemo(() => {
    return recentTop5.filter((item) => {
      if (selectedTab === "job" && item.type !== "Job") return false;
      if (selectedTab === "internship" && item.type !== "Internship") return false;
      return true;
    });
  }, [recentTop5, selectedTab]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-6 lg:p-7 shadow-2xs flex flex-col gap-4 sm:gap-5 w-full">
      {/* Header Row: Title & Actions */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-slate-100 flex-wrap sm:flex-nowrap">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-base xs:text-lg sm:text-[20px] font-bold text-slate-900 tracking-tight">
              Recent Jobs &amp; Internships
            </h2>
            <span className="text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#003996] border border-blue-200/70 shrink-0">
              Top 5 Recent
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Monitor, edit and review candidates for your latest postings.
          </p>
        </div>

        {/* View All Button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => navigate("/recruiter/jobs")}
            className="border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-[#003996] hover:border-blue-200 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 shadow-2xs active:scale-95"
          >
            <span>View All Listings</span>
            <ArrowUpRight size={14} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* Filter Tabs Row */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        <button
          type="button"
          onClick={() => setSelectedTab("all")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            selectedTab === "all"
              ? "bg-gradient-to-r from-[#003996] to-[#005DF6] text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#003996] hover:border-slate-300"
          }`}
        >
          <Layers size={13} />
          <span>All</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
              selectedTab === "all"
                ? "bg-white/20 text-white font-bold"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {counts.all}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedTab("job")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            selectedTab === "job"
              ? "bg-gradient-to-r from-[#003996] to-[#005DF6] text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#003996] hover:border-slate-300"
          }`}
        >
          <Briefcase size={13} />
          <span>Jobs</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
              selectedTab === "job"
                ? "bg-white/20 text-white font-bold"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {counts.job}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedTab("internship")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            selectedTab === "internship"
              ? "bg-gradient-to-r from-[#003996] to-[#005DF6] text-white shadow-xs"
              : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-[#003996] hover:border-slate-300"
          }`}
        >
          <GraduationCap size={13} />
          <span>Internships</span>
          <span
            className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
              selectedTab === "internship"
                ? "bg-white/20 text-white font-bold"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {counts.internship}
          </span>
        </button>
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
          <div className="text-center py-12 px-4 bg-slate-50/70 rounded-2xl border border-dashed border-slate-200 flex flex-col items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#003996] border border-blue-100 flex items-center justify-center">
              <Briefcase size={22} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                No recent opportunities in this category
              </p>
              <p className="text-xs text-slate-500 max-w-sm mt-1">
                You haven't posted any listings for this tab yet. Start attracting talented applicants today.
              </p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <button
                type="button"
                onClick={() => navigate("/recruiter/post-job")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#003996] to-[#005DF6] text-white text-xs font-semibold shadow-xs hover:shadow-sm transition-all cursor-pointer active:scale-95"
              >
                <Plus size={14} />
                <span>Post Job</span>
              </button>
              <button
                type="button"
                onClick={() => navigate("/recruiter/post-internship")}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-2xs transition-all cursor-pointer active:scale-95"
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
              onEdit={onEdit}
              onClose={onClose}
              onReopen={onReopen}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default memo(RecentOpportunities);
