import React, { useState, useRef, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Briefcase,
  GraduationCap,
  ChevronDown,
  Calendar,
  RefreshCw,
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
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
      {/* Title & Live Status + Date */}
      <div>
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          <h1 className="text-xl xs:text-2xl sm:text-[28px] font-bold text-[#0F172A] tracking-tight">
            Recruiter Dashboard
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#DCFCE7] text-[#16A34A] border border-emerald-200/60 shadow-2xs">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
            Live Portal
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[#64748B] text-xs sm:text-sm mt-1">
          <span className="flex items-center gap-1 text-gray-400">
            <Calendar size={13} />
            <span>{formattedDate}</span>
          </span>
          <span className="hidden xs:inline">•</span>
          <span>Manage your jobs, internships and candidates in one place.</span>
        </div>
      </div>

      {/* Right Actions: Refresh Button + Post Button with Dropdown */}
      <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto justify-between sm:justify-end shrink-0">
        {/* Real-time Refresh Button */}
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="p-2 sm:p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-blue-50 text-[#1E40AF] transition-all cursor-pointer shadow-2xs active:scale-95 disabled:opacity-50 shrink-0"
            title="Refresh dashboard data"
          >
            <RefreshCw
              size={16}
              className={`transition-transform duration-700 ${
                isRefreshing ? "animate-spin text-[#1E40AF]" : ""
              }`}
            />
          </button>
        )}

        {/* Post Button with Dropdown */}
        <div className="relative flex-1 sm:flex-initial" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="text-white px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl font-semibold text-xs sm:text-[14px] flex items-center justify-center gap-1.5 sm:gap-2 transition-all hover:opacity-95 hover:shadow-md w-full sm:w-auto cursor-pointer shadow-sm active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)",
            }}
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>Post Job / Internship</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-full xs:w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/recruiter/post-job");
                }}
                className="w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-blue-50/70 transition-colors text-sm text-[#111827] font-medium cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1E40AF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Briefcase size={16} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 group-hover:text-[#1E40AF] transition-colors">
                    Post a Job
                  </div>
                  <div className="text-xs text-gray-500 font-normal">
                    Create full-time or part-time job
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  navigate("/recruiter/post-internship");
                }}
                className="w-full text-left px-4 py-2.5 flex items-center gap-3 hover:bg-purple-50/70 transition-colors text-sm text-[#111827] font-medium cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 group-hover:text-[#7C3AED] transition-colors">
                    Post an Internship
                  </div>
                  <div className="text-xs text-gray-500 font-normal">
                    Hire interns for your projects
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
