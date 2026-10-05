import React, { memo, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Layers, Briefcase, GraduationCap } from "lucide-react";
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
    <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-3.5 xs:p-4 sm:p-6 lg:p-7 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col gap-4 sm:gap-5 w-full">
      {/* Header Row: Title & Actions */}
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-base xs:text-lg sm:text-[20px] font-bold text-[#0F172A] tracking-tight">
              Recent Jobs & Internships
            </h2>
            <span className="text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-[#1E40AF] border border-blue-200/80 shrink-0">
              Top 5 Recent
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 truncate xs:whitespace-normal">
            Monitor, edit and review candidates for your latest postings.
          </p>
        </div>

        {/* View All Button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => navigate("/recruiter/jobs")}
            className="border border-gray-200 text-[#374151] hover:bg-blue-50/70 hover:text-[#1E40AF] hover:border-blue-300 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center gap-1 shrink-0"
          >
            <span>View All</span>
            <ArrowUpRight size={14} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* Filter Tabs Row */}
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        <button
          type="button"
          onClick={() => setSelectedTab("all")}
          className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${selectedTab === "all"
              ? "bg-[#1E40AF] text-white shadow-xs"
              : "border border-gray-200 text-gray-600 hover:bg-blue-50/60 hover:text-[#1E40AF]"
            }`}
          style={
            selectedTab === "all"
              ? { background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)" }
              : undefined
          }
        >
          <Layers size={13} />
          <span>All</span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedTab === "all"
                ? "bg-white/20 text-white font-bold"
                : "bg-gray-100 text-gray-600"
              }`}
          >
            {counts.all}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedTab("job")}
          className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${selectedTab === "job"
              ? "bg-[#1E40AF] text-white shadow-xs"
              : "border border-gray-200 text-gray-600 hover:bg-blue-50/60 hover:text-[#1E40AF]"
            }`}
          style={
            selectedTab === "job"
              ? { background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)" }
              : undefined
          }
        >
          <Briefcase size={13} />
          <span>Jobs</span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedTab === "job"
                ? "bg-white/20 text-white font-bold"
                : "bg-gray-100 text-gray-600"
              }`}
          >
            {counts.job}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSelectedTab("internship")}
          className={`px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${selectedTab === "internship"
              ? "bg-[#1E40AF] text-white shadow-xs"
              : "border border-gray-200 text-gray-600 hover:bg-blue-50/60 hover:text-[#1E40AF]"
            }`}
          style={
            selectedTab === "internship"
              ? { background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)" }
              : undefined
          }
        >
          <GraduationCap size={13} />
          <span>Internships</span>
          <span
            className={`px-1.5 py-0.2 rounded-full text-[10px] ${selectedTab === "internship"
                ? "bg-white/20 text-white font-bold"
                : "bg-gray-100 text-gray-600"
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
                className="border border-gray-100 rounded-2xl p-5 bg-gray-50/60 animate-pulse flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-xl" />
                  <div className="flex flex-col gap-2 flex-1">
                    <div className="h-5 bg-gray-200 rounded w-1/3" />
                    <div className="h-4 bg-gray-200 rounded w-1/4" />
                  </div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-1/2 mt-1" />
              </div>
            ))}
          </div>
        ) : filteredList.length === 0 ? (
          <div className="text-center py-10 px-4 bg-gray-50/60 rounded-2xl border border-dashed border-gray-200 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
              <Briefcase size={20} />
            </div>
            <p className="text-sm font-semibold text-gray-700">
              No recent opportunities
            </p>
            <p className="text-xs text-gray-500 max-w-sm">
              You don't have any listings yet. Click 'Post Job / Internship' to get started.
            </p>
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
