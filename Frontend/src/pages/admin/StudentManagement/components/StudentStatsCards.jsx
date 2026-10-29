import React, { memo } from "react";
import { AdminStatsGrid } from "../../../../components/admin/common";
import { STAT_CARDS_DATA } from "../data/studentMockData";

const StudentStatsCards = () => {
  const stats = STAT_CARDS_DATA.map((card) => ({
    ...card,
    valColor: card.iconColor || "text-blue-600",
  }));

  return (
    <div className="mb-6 font-['Inter',sans-serif]">
      <AdminStatsGrid
        stats={stats}
        columns="grid-cols-2 lg:grid-cols-4"
      />
    </div>
  );
};

export default memo(StudentStatsCards);
