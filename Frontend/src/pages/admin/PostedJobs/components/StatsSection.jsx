import { AdminStatsGrid } from "../../../../components/admin/common";

const pad = (n) => String(n).padStart(2, "0");

/** Count jobs whose postedDate (YYYY-MM-DD) starts with the given prefix. */
const countPostedWithPrefix = (jobs, prefix) =>
  jobs.filter((job) => String(job.postedDate || "").startsWith(prefix)).length;

export default function StatsSection({ jobs = [] }) {
  const now = new Date();
  const year = String(now.getFullYear());
  const month = `${year}-${pad(now.getMonth() + 1)}`;
  const today = `${month}-${pad(now.getDate())}`;

  const cards = [
    {
      title: "Total Jobs",
      value: jobs.length,
      tone: "primary",
    },
    {
      title: "Posted Today",
      value: countPostedWithPrefix(jobs, today),
      tone: "warning",
    },
    {
      title: "Posted This Month",
      value: countPostedWithPrefix(jobs, month),
      tone: "success",
    },
    {
      title: "Posted This Year",
      value: countPostedWithPrefix(jobs, year),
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
