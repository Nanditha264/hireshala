import React, { memo } from "react";
import { AdminStatsGrid } from "../../../../components/admin/common";

const STATS_DATA = [
  {
    id: 1,
    title: "Homepage Banners",
    value: 12,
    valColor: "text-blue-600",
  },
  {
    id: 2,
    title: "Notifications",
    value: 6,
    valColor: "text-amber-500",
  },
  {
    id: 3,
    title: "Announcements",
    value: 3,
    valColor: "text-emerald-600",
  },
  {
    id: 4,
    title: "Pricing Models",
    value: 4,
    valColor: "text-indigo-600",
  },
];

const ContentStatsCards = () => {
  return (
    <div className="mb-6 font-['Inter',sans-serif]">
      <AdminStatsGrid
        stats={STATS_DATA}
        columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      />
    </div>
  );
};

export default memo(ContentStatsCards);
