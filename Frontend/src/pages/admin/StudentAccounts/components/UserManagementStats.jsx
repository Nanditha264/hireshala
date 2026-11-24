import { memo } from "react";

// Reusable MetricCard component with direct export icon and click-to-filter
export const MetricCard = memo(function MetricCard({
  id,
  label,
  value,
  isActive = false,
  onClick,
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
      className={`group rounded-xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[96px] min-w-0 select-none cursor-pointer ${isActive
        ? "bg-blue-50/40 border-[#0A58D0] ring-2 ring-[#0A58D0]/20 shadow-xs"
        : "bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/40 shadow-2xs hover:shadow-xs"
        }`}
    >
      {/* Label Area */}
      <div>
        <span
          className={`text-xs font-medium block truncate ${
            isActive ? "text-[#0A58D0]" : "text-slate-600"
          }`}
          title={label}
        >
          {label}
        </span>
      </div>

      {/* Value Area */}
      <div>
        <span
          className={`text-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-1 block ${
            isActive ? "text-[#0A58D0]" : "text-blue-600"
          }`}
        >
          {value}
        </span>
      </div>
    </div>
  );
});

const formatStatValue = (val) => {
  if (val === null || val === undefined || val === "") return "0";
  if (typeof val === "number") return val.toLocaleString();
  const parsed = Number(String(val).replaceAll(",", ""));
  return !Number.isNaN(parsed) ? parsed.toLocaleString() : String(val);
};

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
      value: formatStatValue(stats.totalAccountsCreated),
    },
    {
      id: "today",
      label: "Accounts Created Today",
      value: formatStatValue(stats.accountsCreatedToday),
    },
    {
      id: "month",
      label: "Accounts Created This Month",
      value: formatStatValue(stats.accountsCreatedThisMonth),
    },
    {
      id: "year",
      label: "Accounts Created This Year",
      value: formatStatValue(stats.accountsCreatedThisYear),
    },
    {
      id: "incomplete",
      label: "Incomplete Profile",
      value: formatStatValue(stats.incompleteProfile),
    },
    {
      id: "completed",
      label: "Completed Profile",
      value: formatStatValue(stats.completedProfile),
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
