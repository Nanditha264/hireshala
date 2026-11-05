import React, { memo } from "react";
import { AdminStatsGrid } from "../../../../components/admin/common";

const DEFAULT_RECRUITER_STATS = [
  {
    id: 1,
    title: "Total Recruiters",
    value: 248,
    valColor: "text-blue-600",
  },
  {
    id: 2,
    title: "Premium Opportunities",
    value: 96,
    valColor: "text-purple-600",
  },
  {
    id: 3,
    title: "Direct Posting",
    value: 54,
    valColor: "text-emerald-600",
  },
];

const RecruiterStats = ({ stats = DEFAULT_RECRUITER_STATS }) => {
  return (
    <div className="mt-4 mb-6 font-['Inter',sans-serif]">
      <AdminStatsGrid
        stats={stats}
        columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      />
    </div>
  );
};

export default memo(RecruiterStats);