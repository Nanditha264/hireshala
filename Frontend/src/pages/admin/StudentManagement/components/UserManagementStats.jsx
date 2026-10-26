import React, { memo } from "react";

// Reusable MetricCard component without icons (Clean & spacious)
export const MetricCard = memo(function MetricCard({
  label,
  value,
  valueColor = "text-[#0A58D0]",
  textColor = "text-[#0A58D0]",
}) {
  const finalColor = valueColor || textColor;
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-4.5 shadow-2xs hover:shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between gap-1.5 min-w-0">
      <span
        className="text-xs sm:text-[13px] font-medium text-slate-500 leading-snug"
        title={label}
      >
        {label}
      </span>
      <span
        className={`text-2xl sm:text-[26px] font-extrabold tracking-tight ${finalColor}`}
      >
        {value}
      </span>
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
