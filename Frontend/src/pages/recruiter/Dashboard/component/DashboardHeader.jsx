import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";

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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#005DF6] border border-blue-200 shadow-2xs">
            <ShieldCheck size={13} className="text-[#005DF6]" />
            <span>Recruiter ID: <strong className="font-mono">{tokenStorage.getRecruiterUniqueId()}</strong></span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-500 text-xs sm:text-sm mt-1">
          <span>Manage your job and internship postings, applications, and candidates in one place.</span>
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
            className="h-9 px-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-blue-600 transition-colors cursor-pointer shadow-2xs active:scale-95 disabled:opacity-50 shrink-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium"
            title="Refresh dashboard data"
          >
            <RefreshCw
              size={14}
              className={`transition-transform duration-700 ${isRefreshing ? "animate-spin text-blue-600" : ""}`}
            />
            <span className="hidden xs:inline">Refresh</span>
          </button>
        )}

        <div className="relative flex-1 sm:flex-initial" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => navigate("/recruiter/post-job")}
            className="w-full sm:w-auto h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm shadow-xs transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Plus size={15} />
            <span>Post Opportunity</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default React.memo(DashboardHeader);
