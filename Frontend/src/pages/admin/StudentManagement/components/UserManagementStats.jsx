import React, { memo } from "react";

// Reusable MetricCard component
export const MetricCard = memo(function MetricCard({
  label,
  value,
  textColor = "text-[#0A58D0]",
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between">
      <span className="text-xs sm:text-[12px] font-medium text-slate-500 leading-snug line-clamp-2 min-h-[34px]">
        {label}
      </span>
      <span
        className={`text-2xl sm:text-[20px] font-extrabold tracking-tight mt-1 ${textColor}`}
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
      textColor: "text-[#0A58D0]",
    },
    {
      id: "today",
      label: "Accounts Created Today",
      value: stats.accountsCreatedToday || "142",
      textColor: "text-[#10B981]",
    },
    {
      id: "month",
      label: "Accounts Created This Month",
      value: stats.accountsCreatedThisMonth || "1,248",
      textColor: "text-[#8B5CF6]",
    },
    {
      id: "year",
      label: "Accounts Created This Year",
      value: stats.accountsCreatedThisYear || "12,436",
      textColor: "text-[#2563EB]",
    },
    {
      id: "incomplete",
      label: "Incomplete Profile",
      value: stats.incompleteProfile || "892",
      textColor: "text-[#F97316]",
    },
    {
      id: "completed",
      label: "Completed Profile",
      value: stats.completedProfile || "3,998",
      textColor: "text-[#0D9488]",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {statItems.map((item) => (
        <MetricCard
          key={item.id}
          label={item.label}
          value={item.value}
          textColor={item.textColor}
        />
      ))}
    </div>
  );
});

export default UserManagementStats;
