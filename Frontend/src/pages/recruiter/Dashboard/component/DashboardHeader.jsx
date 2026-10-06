import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Briefcase,
  GraduationCap,
  ChevronDown,
  Calendar,
  RefreshCw,
  Sparkles,
} from "lucide-react";

const DashboardHeader = ({ onRefresh, isRefreshing = false }) => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const formattedDate = useMemo(() => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
      {/* Title & Live Status + Date */}
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Recruiter Dashboard
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 shadow-2xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Live Portal
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 text-xs sm:text-sm mt-1">
          <span className="flex items-center gap-1.5 text-slate-400 font-medium">
            <Calendar size={13} className="text-slate-400" />
            <span>{formattedDate}</span>
          </span>
          <span className="hidden xs:inline text-slate-300">•</span>
          <span>Monitor active listings, evaluate applicants, and manage your hiring pipeline.</span>
        </div>
      </div>

      {/* Right Actions: Refresh Button + Post Button with Dropdown */}
      <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end shrink-0">
        {/* Real-time Refresh Button */}
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="h-10 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#003996] transition-all cursor-pointer shadow-2xs active:scale-95 disabled:opacity-50 shrink-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold"
            title="Refresh dashboard data"
          >
            <RefreshCw
              size={15}
              className={`transition-transform duration-700 ${
                isRefreshing ? "animate-spin text-[#003996]" : ""
              }`}
            />
            <span className="hidden xs:inline">Refresh</span>
          </button>
        )}

        {/* Post Button with Dropdown */}
        <div className="relative flex-1 sm:flex-initial" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="w-full sm:w-auto h-10 px-4.5 rounded-xl bg-gradient-to-r from-[#003996] to-[#005DF6] hover:from-[#002d7a] hover:to-[#004ec4] text-white font-semibold text-xs sm:text-sm shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>Post Opportunity</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-full xs:w-64 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/recruiter/post-job");
                }}
                className="w-full text-left px-3.5 py-2.5 flex items-center gap-3 hover:bg-blue-50/70 transition-colors text-sm text-slate-800 font-medium cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#003996] border border-blue-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Briefcase size={16} />
                </div>
                <div>
                  <div className="font-bold text-slate-900 group-hover:text-[#003996] transition-colors text-xs sm:text-sm">
                    Post a Job
                  </div>
                  <div className="text-[11px] text-slate-500 font-normal">
                    Create full-time or part-time job
                  </div>
                </div>
              </button>

              <div className="border-t border-slate-100 my-1" />

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/recruiter/post-internship");
                }}
                className="w-full text-left px-3.5 py-2.5 flex items-center gap-3 hover:bg-purple-50/70 transition-colors text-sm text-slate-800 font-medium cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-[#7C3AED] border border-purple-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <div className="font-bold text-slate-900 group-hover:text-[#7C3AED] transition-colors text-xs sm:text-sm">
                    Post an Internship
                  </div>
                  <div className="text-[11px] text-slate-500 font-normal">
                    Hire interns for projects & cohorts
                  </div>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(DashboardHeader);
