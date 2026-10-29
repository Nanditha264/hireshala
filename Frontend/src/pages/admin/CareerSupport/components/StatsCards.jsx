import React, { memo } from "react";
import { AdminStatsGrid } from "../../../../components/admin/common";

const TONE_COLORS = {
  total: "text-blue-600",
  today: "text-amber-500",
  month: "text-emerald-600",
  year: "text-indigo-600",
};

const PALETTE = ["text-blue-600", "text-amber-500", "text-emerald-600", "text-indigo-600"];

function StatsCards({ stats = [] }) {
  const formattedStats = stats.map((stat, idx) => ({
    ...stat,
    title: stat.label || stat.title,
    valColor: TONE_COLORS[stat.id] || PALETTE[idx % PALETTE.length],
  }));

  return (
    <div className="mb-6 font-['Inter',sans-serif]">
      <AdminStatsGrid
        stats={formattedStats}
        columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      />
    </div>
  );
}

export default memo(StatsCards);
