import React from "react";
import { ArrowRight } from "lucide-react";
import linePeopleIcon from "../../../../../assets/images/line-people.svg";
import linePlusPeopleIcon from "../../../../../assets/images/line-plus-people.svg";

/**
 * CandidateStatCards Component
 *
 * Renders the top candidate summary cards with balanced vertical spacing:
 * 1. All Candidates (total applications received)
 * 2. New Candidates (fresh applications awaiting review)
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
      actionText: "View all application",
      onAction: onViewAll,
      badgeBg: "bg-[#F5E6FF] border-[#003EA8]",
      iconSrc: linePeopleIcon,
    },
    {
      id: "new-candidates",
      count: newCandidates,
      title: "New Candidates",
      description: "Fresh application awaiting review .",
      actionText: "Review all application",
      onAction: onReviewNew,
      badgeBg: "bg-[#D1FAE5] border-[#003EA8]",
      iconSrc: linePlusPeopleIcon,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-6 md:gap-12 w-full">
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
            className="
              relative
              overflow-hidden
              w-full
              h-[157px] md:h-[235px]
              rounded-[14px] md:rounded-[20px]
              border
              border-[#012C95]
              bg-[#012C95]
              px-3 md:px-8
              py-3 md:py-[20px]
              text-white
              shadow-sm
              flex
              flex-col
              justify-between
              box-border
              transition-transform
              hover:scale-[1.005]
              cursor-pointer
              focus:outline-none
              focus:ring-2
              focus:ring-blue-400
            "
          >
            {/* Top-Right Soft Decorative Accent Circle */}
            <div
              className="
                absolute
                -top-6 md:-top-8
                -right-6 md:-right-8
                w-24 md:w-36
                h-24 md:h-36
                rounded-full
                bg-white/10
                pointer-events-none
              "
              aria-hidden="true"
            />

            {/* Top Section */}
            <div>
              {/* Icon Badge Box — 46×38px on mobile, 68×56px on desktop */}
              <div
                className={`
                  w-[46px] md:w-[68px]
                  h-[38px] md:h-[56px]
                  rounded-[8px] md:rounded-[10px]
                  border
                  ${card.badgeBg}
                  flex
                  items-center
                  justify-center
                  mb-2 md:mb-4
                `}
              >
                <img
                  src={card.iconSrc}
                  alt={card.title}
                  className="w-[22px] h-[22px] md:w-[32px] md:h-[32px] object-contain shrink-0"
                />
              </div>

              {/* Stat Counter Number */}
              <h2 className="font-inter font-semibold text-[18px] md:text-[24px] leading-none text-white mt-1.5 md:mt-3.5 mb-1 md:mb-3.5">
                {card.count ?? 0}
              </h2>

              {/* Stat Title */}
              <p className="font-inter font-medium text-[12px] md:text-[16px] leading-none text-white mb-1 md:mb-3.5">
                {card.title}
              </p>

              {/* Short Description — hidden on mobile to save vertical space */}
              <p className="hidden md:block w-[259px] font-inter font-medium text-[15px] leading-[16px] tracking-normal text-[#C9CDD2] mb-4">
                {card.description}
              </p>

              {/* Short truncated description on mobile only */}
              <p className="md:hidden font-inter font-normal text-[10px] leading-[13px] text-[#C9CDD2] mb-2 line-clamp-1">
                {card.description}
              </p>


              {/* Separator Line */}
              <div className="w-full border-b border-[#CCCCCC] opacity-60" />
            </div>

            {/* Bottom Navigation Link */}
            <div className="pt-1.5 md:pt-3.5 pb-0.5 md:pb-1">
              <div
                className="
                  flex
                  items-center
                  gap-1.5 md:gap-[24px]
                  font-inter
                  font-semibold
                  text-[11px] md:text-[16px]
                  leading-none md:leading-[16px]
                  text-white
                  no-underline
                "
              >
                <span className="whitespace-nowrap inline-flex items-center gap-1">
                  {/* Strip " application" on mobile — show full text on desktop */}
                  <span>{(card.actionText || "").replace(" application", "")}</span>
                  <span className="hidden md:inline"> application</span>
                </span>
                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-white shrink-0" strokeWidth={2.5} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CandidateStatCards;
