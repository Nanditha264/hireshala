import { memo } from "react";
import { AdminStatsGrid } from "../../../../components/admin/common";

const ManagedHiringKpiCards = memo(function ManagedHiringKpiCards({
  totalHr = 4,
  activeHr = 4,
  paidApplicationsToday = 42,
  paidApplicationsMonth = 684,
  paidApplicationsYear = 4812,
}) {
  const cards = [
    {
      id: "total_hr",
      label: "Total HR Accounts",
      value: totalHr,
      tone: "blue",
    },
    {
      id: "active_hr",
      label: "Active HR Accounts",
      value: activeHr,
      tone: "emerald",
    },
    {
      id: "paid_today",
      label: "Paid Apps · Today",
      value: paidApplicationsToday,
      tone: "warning",
    },
    {
      id: "paid_month",
      label: "Paid Apps · This Month",
      value: paidApplicationsMonth,
      tone: "indigo",
    },
    {
      id: "paid_year",
      label: "Paid Apps · This Year",
      value: paidApplicationsYear,
      tone: "purple",
    },
  ];

  return (
    <AdminStatsGrid
      stats={cards}
      columns="grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
      className="mb-6"
    />
  );
});

export default ManagedHiringKpiCards;
