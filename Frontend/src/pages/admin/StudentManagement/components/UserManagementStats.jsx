import React, { memo } from "react";

// Reusable MetricCard component without icons (Clean, compact & perfectly aligned)
export const MetricCard = memo(function MetricCard({
  label,
  value,
  valueColor = "text-[#0A58D0]",
  textColor = "text-[#0A58D0]",
}) {
  const finalColor = valueColor || textColor;
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 shadow-2xs hover:shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between h-[96px] min-w-0 select-none">
      {/* Label Area (Uniform height for consistent baseline) */}
      <div className="min-h-[36px] flex flex-col justify-start">
        <span
          className="text-xs sm:text-[12.5px] font-medium text-slate-500 leading-snug line-clamp-2"
          title={label}
        >
          {label}
        </span>
      </div>

      {/* Value Area (Smaller, bold & aligned to bottom) */}
      <div className="flex items-baseline justify-between mt-auto pt-1">
        <span
          className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none ${finalColor}`}
        >
          {value}
        </span>
      </div>
    </div>
  );
});

const UserManagementStats = memo(function UserManagementStats({ stats = {} }) {
  const statItems = [
    {
      id: "total",
      label: "Total Accounts Created",
      value: stats.totalAccountsCreated || "4,892",
      valueColor: "text-[#0A58D0]",
    },
    {
      id: "today",
      label: "Accounts Created Today",
      value: stats.accountsCreatedToday || "142",
      valueColor: "text-emerald-600",
    },
    {
      id: "month",
      label: "Accounts Created This Month",
      value: stats.accountsCreatedThisMonth || "1,248",
      valueColor: "text-purple-600",
    },
    {
      id: "year",
      label: "Accounts Created This Year",
      value: stats.accountsCreatedThisYear || "12,436",
      valueColor: "text-sky-600",
    },
    {
      id: "incomplete",
      label: "Incomplete Profile",
      value: stats.incompleteProfile || "892",
      valueColor: "text-amber-500",
    },
    {
      id: "completed",
      label: "Completed Profile",
      value: stats.completedProfile || "3,998",
      valueColor: "text-teal-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
      {statItems.map((item) => (
        <MetricCard
          key={item.id}
          label={item.label}
          value={item.value}
          valueColor={item.valueColor}
        />
      ))}
    </div>
  );
});

export default UserManagementStats;
