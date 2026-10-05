import React, { memo } from "react";
import {
  MapPin,
  CircleDot,
  Building2,
  Users,
  Briefcase,
  GraduationCap,
  Clock,
} from "lucide-react";
import {
  parseLocationString,
  parseFieldString,
  formatTimeAgo,
} from "./dashboardHelpers";

const OpportunityCard = ({
  item,
  onApplications,
  onEdit,
  onClose,
  onReopen,
  onDelete,
}) => {
  const displayTitle = parseFieldString(item.title, "Untitled Opportunity");
  const displayDepartment = parseFieldString(item.department, "General");
  const displayLocation = parseLocationString(item.location);
  const displayWorkMode = parseFieldString(item.workMode, "Remote");
  const isItemActive = String(item.status || "").toLowerCase() === "active";
  const isJob = item.type === "Job";
  const timeAgo = formatTimeAgo(item.createdAt);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-gray-200 transition-all duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 group">
      {/* Left Column: Monogram Avatar + Details */}
      <div className="flex items-start gap-3.5 min-w-0">
        {/* Monogram Box */}
        <div
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 border transition-transform duration-200 group-hover:scale-105 ${isJob
            ? "bg-blue-50 text-[#1E40AF] border-blue-100"
            : "bg-purple-50 text-[#7C3AED] border-purple-100/80"
            }`}
        >
          {isJob ? (
            <Briefcase size={20} strokeWidth={2.2} />
          ) : (
            <GraduationCap size={22} strokeWidth={2.2} />
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col min-w-0 flex-1">
          {/* Title & Time */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className="text-base sm:text-[17px] font-bold text-[#0F172A] tracking-tight truncate">
              {displayTitle}
            </h3>

            {/* Time Ago */}
            <span className="text-xs text-[#94A3B8] font-medium flex items-center gap-1 shrink-0">
              <Clock size={12} className="text-gray-400" />
              {timeAgo}
            </span>
          </div>

          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {/* Live Active / Closed Badge */}
            {isItemActive ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Active
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                <span className="inline-block w-2 h-2 rounded-full bg-slate-400" />
                Closed
              </span>
            )}

            {/* Type Badge */}
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${isJob
                ? "bg-blue-50 text-[#1E40AF] border-blue-100"
                : "bg-purple-50 text-[#7C3AED] border-purple-100"
                }`}
            >
              {item.type}
            </span>

            {/* Applications Pill */}
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200/80">
              <Users size={12} className="text-gray-500" />
              <strong>{item.applicationsCount ?? 0}</strong> Applications
            </span>
          </div>

          {/* Meta Chips Row */}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-[#64748B] font-medium mt-3">
            <div className="flex items-center gap-1.5 bg-slate-50/70 px-2 py-0.5 rounded-md border border-slate-100">
              <Building2 size={13} className="text-gray-400" />
              <span>{displayDepartment}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50/70 px-2 py-0.5 rounded-md border border-slate-100">
              <MapPin size={13} className="text-gray-400" />
              <span>{displayLocation}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-50/70 px-2 py-0.5 rounded-md border border-slate-100">
              <CircleDot size={13} className="text-gray-400" />
              <span>{displayWorkMode}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-end lg:self-center pt-2 lg:pt-0 border-t lg:border-t-0 border-gray-100 w-full lg:w-auto justify-end">
        {/* Applications */}


        {/* Edit */}
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="border border-gray-200 bg-white hover:bg-gray-50 text-[#1E293B] font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer text-center shadow-2xs active:scale-95"
        >
          Edit
        </button>

        {/* Close / ReOpen */}
        {isItemActive ? (
          <button
            type="button"
            onClick={() => onClose(item)}
            className="border border-amber-300 text-amber-800 bg-amber-50 hover:bg-amber-100 font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer text-center shadow-2xs active:scale-95"
          >
            Close
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onReopen(item)}
            className="border border-emerald-400 text-emerald-800 bg-[#ECFDF5] hover:bg-emerald-100 font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer text-center shadow-2xs active:scale-95"
          >
            ReOpen
          </button>
        )}

        {/* Delete */}
        <button
          type="button"
          onClick={() => onDelete(item)}
          className="border border-gray-200 bg-white hover:bg-red-50 hover:border-red-200 text-[#DC2626] font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl transition-all cursor-pointer text-center shadow-2xs active:scale-95"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default memo(OpportunityCard);
