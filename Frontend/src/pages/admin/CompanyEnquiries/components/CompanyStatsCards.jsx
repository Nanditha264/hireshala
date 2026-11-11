import { AdminStatsGrid } from "../../../../components/admin/common";

const TONE_MAP = {
  total: "blue",
  today: "warning",
  month: "success",
  year: "indigo",
};

const FALLBACK_TONES = ["blue", "warning", "success", "indigo"];

export default function CompanyStatsCards({ stats = [] }) {
  const mappedStats = stats.map((stat, idx) => ({
    ...stat,
    tone: stat.tone || TONE_MAP[stat.id] || FALLBACK_TONES[idx % FALLBACK_TONES.length],
  }));

  return (
    <AdminStatsGrid
      stats={mappedStats}
      columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      className="mb-6"
    />
  );
}
