
import { ArrowRight } from "lucide-react";
import linePeopleIcon from "../../../../../assets/images/line-people.svg";
import linePlusPeopleIcon from "../../../../../assets/images/line-plus-people.svg";

/**
 * CandidateStatCards Component
 *
 *
 *
 * @param {Object} props
 * @param {number} [props.allCandidates=221] - Total candidate count
 * @param {number} [props.newCandidates=45] - New candidate count
 * @param {Function} [props.onViewAll] - Handler for "View all application"
 * @param {Function} [props.onReviewNew] - Handler for "Review all application"
 */
const CandidateStatCards = ({
  allCandidates = 0,
  newCandidates = 0,
  onViewAll = () => {},
  onReviewNew = () => {},
}) => {
  const cardsConfig = [
    {
      id: "all-candidates",
      count: allCandidates,
      title: "All Candidates",
      description: "Applications received since posting.",
      actionText: "View all applications",
      onAction: onViewAll,
    },
    {
      id: "new-candidates",
      count: newCandidates,
      title: "New Candidates",
      description: "Fresh applications awaiting review.",
      actionText: "Review applications",
      onAction: onReviewNew,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
      {cardsConfig.map((card) => {
        return (
          <div
            key={card.id}
            role="button"
            tabIndex={0}
            onClick={card.onAction}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.onAction?.();
              }
            }}
            className="bg-white rounded-xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs flex flex-col justify-between hover:border-blue-200 hover:shadow-xs transition-all cursor-pointer group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold text-slate-500 tracking-wide uppercase">
                  {card.title}
                </span>
              </div>

              <div className="text-2xl font-medium text-slate-900 tracking-tight leading-none mb-2">
                {card.count ?? 0}
              </div>

              <p className="text-xs text-slate-500 font-normal">
                {card.description}
              </p>
            </div>

            <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-blue-600 group-hover:text-blue-700">
              <span>{card.actionText}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CandidateStatCards;
