import React, { memo } from "react";
import { Navigation, CircleDot } from "lucide-react";
import { parseLocationString, parseFieldString } from "./dashboardHelpers";

const OpportunityCard = ({
  item,
  onApplications,
  onEdit,
  onClose,
  onReopen,
  onDelete,
}) => {
  const displayTitle = parseFieldString(item.title, "Untitled");
  const displayDepartment = parseFieldString(item.department, "General");
  const displayLocation = parseLocationString(item.location);
  const displayWorkMode = parseFieldString(item.workMode, "Remote");
  const isItemActive = String(item.status || "").toLowerCase() === "active";

  return (
    <div className="border border-gray-200 rounded-xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white hover:border-gray-300 transition-all">
      {/* Left Column: Title, Badges, Details */}
      <div className="flex flex-col min-w-0">
        <h3 className="text-base sm:text-[18px] font-bold text-[#111827] truncate">
          {displayTitle}
        </h3>

        {/* Badges Row */}
        <div className="flex items-center gap-2 mt-2">
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold transition-colors ${
              isItemActive
                ? "bg-[#DCFCE7] text-[#16A34A]"
                : "bg-red-50 text-red-600 border border-red-200/60"
            }`}
          >
            {isItemActive ? "Active" : "Closed"}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-[#EFF6FF] text-[#2563EB]">
            {item.type}
          </span>
        </div>

        {/* Details Row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-[13px] text-[#6B7280] mt-3">
          <div className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 bg-gray-400 rounded-xs" />
            <span>{displayDepartment}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Navigation size={13} className="text-gray-400" />
            <span>{displayLocation}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <CircleDot size={13} className="text-gray-400" />
            <span>{displayWorkMode}</span>
          </div>

          <div>
            <span>{item.applicationsCount ?? 0} Applications</span>
          </div>
        </div>
      </div>

      {/* Right Column: Action Buttons */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0 self-end lg:self-center">
        <button
          type="button"
          onClick={() => onApplications(item)}
          className="border border-gray-200 text-[#374151] hover:bg-gray-50 font-medium text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer text-center"
        >
          Applications
        </button>

        <button
          type="button"
          onClick={() => onEdit(item)}
          className="border border-gray-200 text-[#374151] hover:bg-gray-50 font-medium text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer text-center"
        >
          Edit
        </button>

        {isItemActive ? (
          <button
            type="button"
            onClick={() => onClose(item)}
            className="border border-amber-300 text-amber-700 bg-amber-50 hover:bg-amber-100 font-medium text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer text-center"
          >
            Close
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onReopen(item)}
            className="border border-emerald-300 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 font-medium text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer text-center"
          >
            ReOpen
          </button>
        )}

        <button
          type="button"
          onClick={() => onDelete(item)}
          className="border border-gray-200 text-[#DC2626] hover:bg-red-50 hover:border-red-200 font-medium text-xs sm:text-sm px-3.5 sm:px-4 py-2 rounded-lg transition-colors cursor-pointer text-center"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default memo(OpportunityCard);
