import React, { memo } from "react";
import { Download } from "lucide-react";

// Reusable MetricCard component with direct export icon and click-to-filter
export const MetricCard = memo(function MetricCard({
  id,
  label,
  value,
  isActive = false,
  onClick,
  onExport,
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick && onClick(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick && onClick(id);
        }
      }}
      className={`group rounded-xl border p-3 sm:p-3.5 transition-all flex flex-col justify-between h-[88px] min-w-0 select-none cursor-pointer ${
        isActive
          ? "bg-blue-50/40 border-[#0A58D0] ring-2 ring-[#0A58D0]/20 shadow-xs"
          : "bg-white border-slate-200/70 hover:border-slate-300 hover:bg-slate-50/40 shadow-2xs hover:shadow-xs"
      }`}
    >
      {/* Label Area + Direct Download Button */}
      <div className="min-h-[30px] flex items-start justify-between gap-1">
        <span
          className={`text-[10px] sm:text-[11px] font-normal uppercase tracking-wider leading-tight line-clamp-2 ${
            isActive ? "text-[#0A58D0]" : "text-slate-400"
          }`}
          title={label}
        >
          {label}
        </span>
        {onExport && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onExport(id, label);
            }}
            className="w-5 h-5 -mr-1 -mt-0.5 rounded-md flex items-center justify-center text-slate-400 hover:text-[#0A58D0] hover:bg-blue-100/80 transition-all cursor-pointer opacity-70 group-hover:opacity-100 shrink-0"
            title={`Export ${label} as CSV`}
          >
            <Download className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Value Area + Active indicator */}
      <div className="flex items-baseline justify-between mt-auto pt-1">
        <span
          className={`text-base sm:text-lg font-medium tracking-tight leading-none ${
            isActive ? "text-[#0A58D0]" : "text-slate-700"
          }`}
        >
          {value}
        </span>
        {isActive && (
          <span className="text-[9px] font-normal text-[#0A58D0] bg-blue-100/70 px-1.5 py-0.2 rounded-full border border-blue-200/60 leading-tight">
            Filtered
          </span>
        )}
      </div>
    </div>
  );
});

const UserManagementStats = memo(function UserManagementStats({
  stats = {},
  activeMetric = null,
  onSelectMetric,
  onExportMetric,
}) {
  const statItems = [
    {
      id: "total",
      label: "Total Accounts Created",
      value: stats.totalAccountsCreated || "4,892",
    },
    {
      id: "today",
      label: "Accounts Created Today",
      value: stats.accountsCreatedToday || "142",
    },
    {
      id: "month",
      label: "Accounts Created This Month",
      value: stats.accountsCreatedThisMonth || "1,248",
    },
    {
      id: "year",
      label: "Accounts Created This Year",
      value: stats.accountsCreatedThisYear || "12,436",
    },
    {
      id: "incomplete",
      label: "Incomplete Profile",
      value: stats.incompleteProfile || "892",
    },
    {
      id: "completed",
      label: "Completed Profile",
      value: stats.completedProfile || "3,998",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
      {statItems.map((item) => (
        <MetricCard
          key={item.id}
          id={item.id}
          label={item.label}
          value={item.value}
          isActive={activeMetric === item.id}
          onClick={onSelectMetric}
          onExport={onExportMetric}
        />
      ))}
    </div>
  );
});

export default UserManagementStats;
