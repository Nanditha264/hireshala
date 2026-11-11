import { AdminStatsGrid } from "../../../../components/admin/common";

const TONE_MAP = {
  total: "blue",
  today: "success",
  month: "purple",
  year: "warning",
};

const FALLBACK_TONES = ["blue", "success", "purple", "warning"];

export default function EnrollStatsCards({ stats = [] }) {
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
