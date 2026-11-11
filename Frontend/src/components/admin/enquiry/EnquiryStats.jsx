import { AdminStatsGrid } from "../common";

export default function EnquiryStats({ stats = { total: 0, pending: 0, resolved: 0 } }) {
  const cards = [
    {
      key: "total",
      label: "Total Enquiries",
      value: stats.total,
      tone: "primary",
    },
    {
      key: "pending",
      label: "Pending Enquiries",
      value: stats.pending,
      tone: "warning",
    },
    {
      key: "resolved",
      label: "Resolved Enquiries",
      value: stats.resolved,
      tone: "success",
    },
  ];

  return (
    <AdminStatsGrid
      stats={cards}
      columns="grid-cols-1 sm:grid-cols-3"
      className="mb-6"
    />
  );
}
