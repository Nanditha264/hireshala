/**
 * "Applications (N)" button for admin tables. Filled when there are applications,
 * outlined when there are none; clicking opens the applicants popup.
 */
export default function ApplicationsCountButton({ total = 0, onClick }) {
  const hasApplications = total > 0;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${total} ${total === 1 ? "application" : "applications"}`}
      style={hasApplications ? { background: "linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)" } : undefined}
      className={`inline-flex items-center gap-2 rounded-lg py-1 pl-3 pr-1 text-[11px] font-medium leading-none transition-all cursor-pointer active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-1 ${
        hasApplications
          ? "text-white shadow-sm hover:opacity-90 hover:shadow-md"
          : "border border-blue-200 bg-white text-[#1A56DB] hover:border-blue-400 hover:bg-blue-50"
      }`}
    >
      <span>Applications</span>
      <span
        className={`flex h-5 min-w-[22px] items-center justify-center rounded-md px-1.5 text-[11px] font-semibold tabular-nums ${
          hasApplications ? "bg-white text-[#0E2E75]" : "bg-blue-50 text-[#1A56DB]"
        }`}
      >
        {total}
      </span>
    </button>
  );
}
