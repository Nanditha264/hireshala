import { AdminStatsGrid } from "../../../../components/admin/common";

const pad = (n) => String(n).padStart(2, "0");

/** Count internships whose postedDate (YYYY-MM-DD) starts with the given prefix. */
const countPostedWithPrefix = (internships, prefix) =>
  internships.filter((item) => String(item.postedDate || "").startsWith(prefix)).length;

export default function StatsSection({ internships = [] }) {
  const now = new Date();
  const year = String(now.getFullYear());
  const month = `${year}-${pad(now.getMonth() + 1)}`;
  const today = `${month}-${pad(now.getDate())}`;

  const cards = [
    {
      title: "Total Internships",
      value: internships.length,
      tone: "primary",
    },
    {
      title: "Posted Today",
      value: countPostedWithPrefix(internships, today),
      tone: "warning",
    },
    {
      title: "Posted This Month",
      value: countPostedWithPrefix(internships, month),
      tone: "success",
    },
    {
      title: "Posted This Year",
      value: countPostedWithPrefix(internships, year),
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
