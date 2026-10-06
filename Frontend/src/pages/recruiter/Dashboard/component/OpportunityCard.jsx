import React, { memo } from "react";
import { Building2, MapPin, CircleDot } from "lucide-react";
import {
  parseLocationString,
  parseFieldString,
} from "./dashboardHelpers";

const OpportunityCard = ({
  item,
  onApplications,
  onEdit,
  onClose,
  onReopen,
  onDelete,
}) => {
  if (!item) return null;

  const displayTitle = parseFieldString(item.title, "Untitled Opportunity");
  const displayDepartment = parseFieldString(item.department, "General");
  const displayLocation = parseLocationString(item.location);
  const displayWorkMode = parseFieldString(item.workMode, "Remote");

  const statusStr = String(item.status || "").toLowerCase();
  const isItemActive = statusStr === "active" || statusStr === "published";

  const displayType =
    item.type?.toLowerCase() === "internship" || item.isInternship
      ? "Internship"
      : "Job";

  const applicationsCount =
    item.applicationsCount ??
    item.applicantsCount ??
    item.totalApplicants ??
    (Array.isArray(item.applications) ? item.applications.length : 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-blue-200/80 transition-all duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 group">
      {/* Left Column: Details */}
      <div className="flex flex-col min-w-0 flex-1">
        {/* Title */}
        <h3 className="text-base sm:text-[17px] font-bold text-slate-900 tracking-tight">
          {displayTitle}
        </h3>

        {/* Badges Row */}
        <div className="flex items-center gap-2 mt-1.5 sm:mt-2">
          {/* Active / Closed Badge */}
          {isItemActive ? (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E8F8F0] text-[#16A34A]">
              Active
            </span>
          ) : (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600">
              Closed
            </span>
          )}

          {/* Type Badge */}
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EEF4FF] text-[#2563EB]">
            {displayType}
          </span>
        </div>

        {/* Meta Row: Department, Location, Work Mode, Applications */}
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-xs sm:text-[13px] text-slate-500 font-medium mt-2.5 sm:mt-3">
          <div className="flex items-center gap-1.5">
            <Building2 size={14} className="text-slate-400 shrink-0" />
            <span>{displayDepartment}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-slate-400 shrink-0" />
            <span>{displayLocation}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <CircleDot size={14} className="text-slate-400 shrink-0" />
            <span>{displayWorkMode}</span>
          </div>

          <button
            type="button"
            onClick={() => onApplications && onApplications(item)}
            className="hover:text-[#003996] transition-colors cursor-pointer text-slate-500 font-medium"
            title="View Applications"
          >
            {applicationsCount} Applications
          </button>
        </div>
      </div>

      {/* Right Column: Action Buttons */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 w-full lg:w-auto justify-end pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 flex-wrap sm:flex-nowrap">
        {/* Candidates Button */}
        <button
          type="button"
          onClick={() => onApplications && onApplications(item)}
          className="flex-1 sm:flex-initial text-center justify-center border border-blue-200/80 bg-blue-50 hover:bg-[#003996] text-[#003996] hover:text-white font-medium text-xs py-2 px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95 whitespace-nowrap"
        >
          Application
        </button>

        {/* Edit */}
        <button
          type="button"
          onClick={() => onEdit && onEdit(item)}
          className="flex-1 sm:flex-initial text-center justify-center border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-medium text-xs sm:text-sm py-2 px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
        >
          Edit
        </button>

        {/* Close / ReOpen */}
        {isItemActive ? (
          <button
            type="button"
            onClick={() => onClose && onClose(item)}
            className="flex-1 sm:flex-initial text-center justify-center border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 font-medium text-xs sm:text-sm py-2 px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
          >
            Close
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onReopen && onReopen(item)}
            className="flex-1 sm:flex-initial text-center justify-center border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium text-xs sm:text-sm py-2 px-3.5 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
          >
            ReOpen
          </button>
        )}

        {/* Delete */}
        <button
          type="button"
          onClick={() => onDelete && onDelete(item)}
          className="flex-1 sm:flex-initial text-center justify-center border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 text-slate-500 hover:text-rose-600 font-medium text-xs sm:text-sm py-2 px-3 rounded-xl transition-all cursor-pointer shadow-2xs active:scale-95"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default memo(OpportunityCard);
