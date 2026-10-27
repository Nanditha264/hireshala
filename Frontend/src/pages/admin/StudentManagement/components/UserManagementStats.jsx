import React, { memo } from "react";

// Reusable MetricCard component without icons (Clean, compact & perfectly aligned)
export const MetricCard = memo(function MetricCard({
  label,
  value,
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/70 p-3 sm:p-3.5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between h-[88px] min-w-0 select-none">
      {/* Label Area */}
      <div className="min-h-[30px] flex flex-col justify-start">
        <span
          className="text-[10px] sm:text-[11px] font-normal text-slate-400 uppercase tracking-wider leading-tight line-clamp-2"
          title={label}
        >
          {label}
        </span>
      </div>

      {/* Value Area (Light, soft non-bold font) */}
      <div className="flex items-baseline justify-between mt-auto pt-1">
        <span className="text-base sm:text-lg font-medium text-slate-700 tracking-tight leading-none">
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
