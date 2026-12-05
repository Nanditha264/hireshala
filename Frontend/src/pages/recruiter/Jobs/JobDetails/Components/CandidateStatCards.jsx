import { useState } from "react";

/**
 * CandidateStatCards Component
 * Matches design in Image 3:
 * - Section header: 'Applications'
 * - 5 horizontal stat cards:
 *   1. Total Received
 *   2. Pending Interview
 *   3. Shortlisted (active blue border)
 *   4. Selected
 *   5. Rejected
 * - Clicking on the card only selects/highlights it (does NOT navigate)
 * - Navigation ONLY happens when clicking the action link (e.g. "View shortlisted →")
 */
const CandidateStatCards = ({
  counts = {},
  onViewAll = () => {},
  onViewPending = () => {},
  onViewShortlisted = () => {},
  onViewSelected = () => {},
  onViewRejected = () => {},
}) => {
  // By default, Shortlisted has the active blue border as in screenshot Image 3
  const [activeCardId, setActiveCardId] = useState("shortlisted");

  const cardsConfig = [
    {
      id: "total-received",
      count: counts.total ?? 0,
      title: "Total Received",
      actionText: "View all applications →",
      onAction: onViewAll,
    },
    {
      id: "pending-interview",
      count: counts.pending ?? 0,
      title: "Pending Interview",
      actionText: "View pending →",
      onAction: onViewPending,
    },
    {
      id: "shortlisted",
      count: counts.shortlisted ?? 0,
      title: "Shortlisted",
      actionText: "View shortlisted →",
      onAction: onViewShortlisted,
    },
    {
      id: "selected",
      count: counts.selected ?? 0,
      title: "Selected",
      actionText: "View selected →",
      onAction: onViewSelected,
    },
    {
      id: "rejected",
      count: counts.rejected ?? 0,
      title: "Rejected",
      actionText: "View rejected →",
      onAction: onViewRejected,
    },
  ];

  return (
    <section className="w-full">
      <h2 className="text-sm sm:text-base font-bold text-slate-900 mb-2.5 sm:mb-3">
        Applications
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 w-full">
        {cardsConfig.map((card) => {
          const isActive = activeCardId === card.id;

          return (
            <div
              key={card.id}
              className={`
                relative bg-white rounded-lg sm:rounded-xl p-3 sm:px-4 sm:py-3 flex flex-col justify-between min-h-[92px] sm:min-h-[96px] transition-colors duration-150 select-none
                ${
                  isActive
                    ? "border border-blue-600 shadow-xs"
                    : "border border-slate-200/90 hover:border-slate-300 shadow-2xs hover:shadow-xs"
                }
              `}
            >
              <button
                type="button"
                aria-label={`Select ${card.title}`}
                onClick={() => setActiveCardId(card.id)}
                className="absolute inset-0 rounded-lg sm:rounded-xl cursor-pointer"
              />
              <div className="relative z-10 pointer-events-none">
                <span className="text-[11px] sm:text-xs font-normal text-slate-500 block truncate">
                  {card.title}
                </span>
                <span className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-none mt-1 sm:mt-1.5 mb-2 sm:mb-2.5 block">
                  {card.count}
                </span>
              </div>

              <div className="relative z-10 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCardId(card.id);
                    card.onAction?.();
                  }}
                  className="text-[11px] sm:text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-1 cursor-pointer transition-colors text-left"
                >
                  {card.actionText}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CandidateStatCards;
