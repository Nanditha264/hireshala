import { AdminStatsGrid } from "../../../../components/admin/common";

export default function StatsSection({ internships = [] }) {
  const cards = [
    {
      title: "Total Internships",
      value: internships.length || 8,
      tone: "primary",
    },
    {
      title: "Posted Today",
      value: 2,
      tone: "warning",
    },
    {
      title: "Posted This Month",
      value: 6,
      tone: "success",
    },
    {
      title: "Posted This Year",
      value: internships.length || 8,
      tone: "indigo",
    },
  ];

  return (
    <AdminStatsGrid
      stats={cards}
      columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      className="mb-6"
    />
  );
}
