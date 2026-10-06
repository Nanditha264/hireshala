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
          <h1 className="text-2xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
            Recruiter Dashboard
          </h1>

        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 text-xs sm:text-sm">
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
              className={`transition-transform duration-700 ${isRefreshing ? "animate-spin text-[#003996]" : ""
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


          </button>


        </div>
      </div>
    </div>
  );
};

export default React.memo(DashboardHeader);
