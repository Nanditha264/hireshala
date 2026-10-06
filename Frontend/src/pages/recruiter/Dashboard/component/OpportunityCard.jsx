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
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-blue-200/80 transition-all duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 group">
      {/* Left Column: Monogram Avatar + Details */}
      <div className="flex items-start gap-3 sm:gap-3.5 min-w-0">
        {/* Monogram Box */}
        <div
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 border transition-transform duration-200 group-hover:scale-105 shadow-2xs ${
            isJob
              ? "bg-blue-50/90 text-[#003996] border-blue-100"
              : "bg-purple-50 text-[#7C3AED] border-purple-100"
          }`}
        >
          {isJob ? (
            <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          ) : (
            <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col min-w-0 flex-1">
          {/* Title & Time */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
            <h3 className="text-sm xs:text-base md:text-[17px] font-bold text-slate-900 tracking-tight">
              {displayTitle}
            </h3>

            {/* Time Ago */}
            <span className="text-[11px] sm:text-xs text-slate-400 font-medium flex items-center gap-1 shrink-0">
              <Clock size={11} className="text-slate-400" />
              {timeAgo}
            </span>
          </div>

          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-1.5 sm:mt-2">
            {/* Live Active / Closed Badge */}
            {isItemActive ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70 shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Active
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400" />
                Closed
              </span>
            )}

            {/* Type Badge */}
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold border ${
                isJob
                  ? "bg-blue-50 text-[#003996] border-blue-200/60"
                  : "bg-purple-50 text-[#7C3AED] border-purple-200/60"
              }`}
            >
              {item.type}
            </span>

            {/* Applications Pill (Interactive) */}
            <button
              type="button"
              onClick={() => onApplications && onApplications(item)}
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#003996] border border-slate-200/80 hover:border-blue-200 transition-colors cursor-pointer"
              title="Click to view candidates"
            >
              <Users size={12} className="text-slate-400 group-hover:text-[#003996]" />
              <span><strong>{item.applicationsCount ?? 0}</strong> Applications</span>
            </button>
          </div>

          {/* Meta Chips Row */}
          <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 text-[11px] sm:text-xs text-slate-500 font-medium mt-2 sm:mt-2.5">
            <div className="flex items-center gap-1 bg-slate-50/80 px-2 py-0.5 rounded-md border border-slate-100">
              <Building2 size={12} className="text-slate-400" />
              <span>{displayDepartment}</span>
            </div>

            <div className="flex items-center gap-1 bg-slate-50/80 px-2 py-0.5 rounded-md border border-slate-100">
              <MapPin size={12} className="text-slate-400" />
              <span>{displayLocation}</span>
            </div>

            <div className="flex items-center gap-1 bg-slate-50/80 px-2 py-0.5 rounded-md border border-slate-100">
              <CircleDot size={12} className="text-slate-400" />
              <span>{displayWorkMode}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Action Buttons */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 w-full lg:w-auto justify-end pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
        {/* Candidates Button */}
        <button
          type="button"
          onClick={() => onApplications && onApplications(item)}
          className="flex-1 sm:flex-initial text-center justify-center border border-blue-200 bg-blue-50/60 hover:bg-blue-100/80 text-[#003996] font-semibold text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95 whitespace-nowrap"
        >
          Candidates
        </button>

        {/* Edit */}
        <button
          type="button"
          onClick={() => onEdit(item)}
          className="flex-1 sm:flex-initial text-center justify-center border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
        >
          Edit
        </button>

        {/* Close / ReOpen */}
        {isItemActive ? (
          <button
            type="button"
            onClick={() => onClose(item)}
            className="flex-1 sm:flex-initial text-center justify-center border border-amber-300 text-amber-800 bg-amber-50 hover:bg-amber-100 font-semibold text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
          >
            Close
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onReopen(item)}
            className="flex-1 sm:flex-initial text-center justify-center border border-emerald-400 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 font-semibold text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
          >
            ReOpen
          </button>
        )}

        {/* Delete */}
        <button
          type="button"
          onClick={() => onDelete(item)}
          className="flex-1 sm:flex-initial text-center justify-center border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-rose-600 font-semibold text-xs sm:text-sm py-1.5 sm:py-2 px-3 sm:px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default memo(OpportunityCard);
