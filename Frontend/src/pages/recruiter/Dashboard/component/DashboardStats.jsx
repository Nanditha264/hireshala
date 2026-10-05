import React, { memo } from "react";

const StatCard = memo(({ label, value, loading }) => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-6 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[110px]">
    <span className="text-[#64748B] text-xs sm:text-sm font-semibold tracking-normal">
      {label}
    </span>
    {loading ? (
      <div className="h-9 w-16 bg-gray-200 animate-pulse rounded mt-2" />
    ) : (
      <span className="text-3xl sm:text-[36px] font-bold text-[#0F172A] mt-2">
        {value}
      </span>
    )}
  </div>
));
StatCard.displayName = "StatCard";

const DashboardStats = ({ stats, loading }) => {
  const cards = [
    { label: "Active Opportunities", value: stats.activeOpportunities },
    { label: "Total Applications", value: stats.totalApplications },
    { label: "Shortlisted", value: stats.shortlisted },
    { label: "Selected", value: stats.selected },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 w-full">
      {cards.map((card) => (
        <StatCard
          key={card.label}
          label={card.label}
          value={card.value}
          loading={loading}
        />
      ))}
    </div>
  );
};

export default memo(DashboardStats);
