import { AdminStatsGrid } from "../../../../components/admin/common";

const WAITING_STATUSES = new Set(["Under Review", "Recheck"]);

const postedWithin = (items, datePrefix) =>
  items.filter((entry) => (entry.postedDate || "").startsWith(datePrefix)).length;

/**
 * Overview cards for the Under Review page. `items` are all jobs and
 * internships currently in the review queue (under review, recheck or rejected).
 */
export default function UnderReviewStats({ items = [] }) {
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
  const month = today.slice(0, 7);

  const cards = [
    {
      title: "Waiting for Review",
      value: items.filter((entry) => WAITING_STATUSES.has(entry.status)).length,
      tone: "warning",
    },
    { title: "Posted Today", value: postedWithin(items, today), tone: "primary" },
    { title: "Posted This Month", value: postedWithin(items, month), tone: "success" },
    {
      title: "Total Rejected",
      value: items.filter((entry) => entry.status === "Rejected").length,
      tone: "danger",
    },
  ];

  return (
    <AdminStatsGrid
      stats={cards}
      columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      className="mb-2"
    />
  );
}
