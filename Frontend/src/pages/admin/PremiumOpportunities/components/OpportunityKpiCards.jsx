import { memo } from "react";

const OpportunityKpiCards = ({ stats, loading }) => {
  const statItems = [
    {
      id: "total",
      label: "Total Opportunities",
      value: stats?.totalOpportunities ?? 0,
      subtitle: "All posted opportunities",
    },
    {
      id: "month",
      label: "This Month",
      value: stats?.thisMonth ?? 0,
      subtitle: "Posted this month",
    },
    {
      id: "year",
      label: "This Year",
      value: stats?.thisYear ?? 0,
      subtitle: "Posted this year",
    },
    {
      id: "active",
      label: "Active",
      value: stats?.active ?? 0,
      subtitle: "Currently visible",
    },
    {
      id: "inactive",
      label: "Inactive",
      value: stats?.inactive ?? 0,
      subtitle: "Not currently visible",
    },
    {
      id: "applications",
      label: "Total Applications",
      value: stats?.totalApplications ?? 0,
      subtitle: "Applications received",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 font-['Inter',sans-serif]">
      {statItems.map((item) => (
        <div
          key={item.id}
          className="rounded-xl p-4 shadow-2xs select-none border border-[#E2E8F0] bg-white"
        >
          <p className="text-[11px] sm:text-xs font-semibold text-[#64748B] select-none truncate">
            {item.label}
          </p>
          <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-[#0F172A] leading-none">
            {loading ? <span className="inline-block h-6 w-12 animate-pulse rounded bg-slate-100" /> : item.value}
          </h3>
          <p className="mt-1 text-[10px] text-[#94A3B8] select-none truncate">
            {item.subtitle}
          </p>
        </div>
      ))}
    </div>
  );
};

export default memo(OpportunityKpiCards);
