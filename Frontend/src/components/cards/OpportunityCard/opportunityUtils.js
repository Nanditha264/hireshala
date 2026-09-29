/**
 * Helper to compute grid columns, gaps, and card styles based on sidebar state.
 */
export function getOpportunityGridConfig(sidebarOpen) {
  const gridCols = sidebarOpen
    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
    : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  const gridGap = sidebarOpen
    ? "gap-5 sm:gap-6 lg:gap-6 xl:gap-7"
    : "gap-5 sm:gap-6 lg:gap-8";

  const cardFix =
    "[&>a]:!w-full [&>a]:!max-w-[320px] [&>a]:min-w-0 [&>a]:h-auto [&>a]:min-h-[360px] sm:[&>a]:h-[360px] [&>a]:p-5 sm:[&>a]:p-6 [&>a]:!rounded-[16px] [&>a]:!border [&>a]:!border-white/60 [&>a]:!shadow-[0_4px_20px_rgba(15,23,42,0.07)] [&>a]:hover:!border-white/90 [&>a]:hover:!shadow-[0_12px_32px_rgba(37,99,235,0.16)] [&>a]:!cursor-default [&>a>div:last-child]:!cursor-pointer";

  return { gridCols, gridGap, cardFix };
}
