import { memo } from "react";

const formatTwoWordsPerLine = (text = "") => {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  if (words.length <= 2) return [words.join(" ")];

  const lines = [];
  for (let i = 0; i < words.length; i += 2) {
    lines.push(words.slice(i, i + 2).join(" "));
  }
  return lines;
};

// Reusable MetricCard component with click-to-filter support
export const MetricCard = memo(function MetricCard({
  id,
  label,
  subtitle,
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
      className={`group rounded-xl border p-4 sm:p-5 transition-all flex flex-col justify-between min-h-[104px] min-w-0 select-none cursor-pointer ${
        isActive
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
}) {
  const statItems = [
    {
      id: "total",
      label: "Total Accounts",
      subtitle: "All-time registered",
      value: formatStatValue(stats.totalAccountsCreated ?? stats.totalAccounts),
    },
    {
      id: "today",
      label: "Created Today",
      subtitle: "New in last 24h",
      value: formatStatValue(stats.accountsCreatedToday),
    },
    {
      id: "month",
      label: "Created This Month",
      subtitle: "Current month",
      value: formatStatValue(stats.accountsCreatedThisMonth),
    },
    {
      id: "year",
      label: "Created This Year",
      subtitle: "Current year",
      value: formatStatValue(stats.accountsCreatedThisYear),
    },
    {
      id: "incomplete",
      label: "Incomplete Profile",
      subtitle: "Pending details",
      value: formatStatValue(stats.incompleteProfile),
    },
    {
      id: "completed",
      label: "Completed Profile",
      subtitle: "Verified profiles",
      value: formatStatValue(stats.completedProfile),
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 ">
      {statItems.map((item) => (
        <MetricCard
          key={item.id}
          id={item.id}
          label={item.label}
          subtitle={item.subtitle}
          value={item.value}
          isActive={activeMetric === item.id}
          onClick={onSelectMetric}
        />
      ))}
    </div>
  );
});

export default UserManagementStats;