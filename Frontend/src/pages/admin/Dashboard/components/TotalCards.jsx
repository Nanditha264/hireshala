import React, { memo } from "react";
import { AdminStatsGrid } from "../../../../components/admin/common";

const STATS_DATA = [
  {
    title: "Total Students",
    value: 18246,
    valColor: "text-blue-600",
  },
  {
    title: "Total Recruiters",
    value: 21246,
    valColor: "text-blue-600",
  },
  {
    title: "Total Companies",
    value: 15820,
    valColor: "text-blue-600",
  },
  {
    title: "Active Internships",
    value: 17246,
    valColor: "text-blue-600",
  },
  {
    title: "Active Jobs",
    value: 12246,
    valColor: "text-blue-600",
  },
  {
    title: "Number of Subadmins",
    value: 56,
    valColor: "text-blue-600",
  },
];

const TotalCards = () => {
  return (
    <div className="w-full mt-6 font-['Inter',sans-serif]">
      <AdminStatsGrid
        stats={STATS_DATA}
        columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  );
};

export default memo(TotalCards);