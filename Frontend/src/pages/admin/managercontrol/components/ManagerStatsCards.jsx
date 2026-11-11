import { AdminStatsGrid } from "../../../../components/admin/common";

export default function ManagerStatsCards({
  totalManagers = 0,
  activeManagers = 0,
  assignedHrs = 0,
  unassignedHrs = 0,
}) {
  const cards = [
    { id: "total_mgr", label: "Total Managers", value: totalManagers, tone: "blue" },
    { id: "active_mgr", label: "Active Managers", value: activeManagers, tone: "emerald" },
    { id: "assigned_hrs", label: "Assigned HRs", value: assignedHrs, tone: "indigo" },
    { id: "unassigned_hrs", label: "Unassigned HRs", value: unassignedHrs, tone: "warning" },
  ];

  return (
    <AdminStatsGrid
      stats={cards}
      columns="grid-cols-2 lg:grid-cols-4"
    />
  );
}
