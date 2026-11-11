import { AdminStatsGrid } from "../../../../components/admin/common";

export default function StatsSection({ jobs = [] }) {
  const cards = [
    {
      title: "Total Jobs",
      value: jobs.length || 15,
      tone: "primary",
    },
    {
      title: "Posted Today",
      value: 3,
      tone: "warning",
    },
    {
      title: "Posted This Month",
      value: 11,
      tone: "success",
    },
    {
      title: "Posted This Year",
      value: jobs.length || 15,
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
