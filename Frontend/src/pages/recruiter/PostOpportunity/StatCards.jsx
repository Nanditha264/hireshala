// Reusable Lucide icons used by the recruiter statistics cards.
import {
  BriefcaseBusiness,
  CircleCheck,
  Clock3,
  CircleX,
} from "lucide-react";

// Statistics card component.
// This component receives the statistics data through the `stats` prop
// and renders all four cards using the same reusable structure.
const StatCards = ({ stats }) => {
  // Maps the icon values from listingsData.js to the correct Lucide icon.
  //
  // IMPORTANT:
  // These keys MUST match the `icon` values used in listingsData.js:
  // "briefcase", "check", "clock", and "close".
  const iconMap = {
    briefcase: BriefcaseBusiness,
    check: CircleCheck,
    clock: Clock3,
    close: CircleX,
  };

  return (
    // Main statistics section.
    // Mobile: 2 cards per row.
    // Large screens: 4 cards in one row.
    <section className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((stat) => {
        // Select the appropriate Lucide icon for the current card.
        const Icon = iconMap[stat.icon];

        return (
          // Individual statistics card.
          // The original Figma card is 253 × 106.
          // The height and visual styling are maintained.
          <article
            key={stat.id}
            className="
              group
              flex
              min-h-[6.625rem]
              w-full
              items-center
              gap-[0.75rem]
              rounded-[0.9375rem]
              border
              border-[#0F172A]/[0.08]
              bg-white
              px-3
              py-3
              transition-all
              duration-200
              ease-in-out
              hover:border-[#1748E8]
              hover:shadow-[0_4px_12px_rgba(23,72,232,0.18)]
              sm:gap-[0.9375rem]
              sm:px-[1.40625rem]
              sm:py-[1.171875rem]
            "
          >
            {/*
              Colored icon container.

              Figma:
              - Container: approximately 41 × 41
              - Rounded corners
              - Icon centered inside
            */}
            <div
              className={`
                flex
                size-[2.578125rem]
                shrink-0
                items-center
                justify-center
                rounded-[0.9375rem]
                ${stat.iconBackground}
              `}
            >
              {/*
                Statistics icon.

                Figma icon size:
                approximately 18 × 18
              */}
              <Icon
                className={`size-[1.125rem] ${stat.iconColor}`}
                strokeWidth={1.8}
              />
            </div>

            {/* Statistics text content */}
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              {/* Statistics label */}
              <p
                className="
                  truncate
                  text-[0.75rem]
                  font-normal
                  uppercase
                  leading-[0.9375rem]
                  tracking-[0.04em]
                  text-[#64748B]
                "
              >
                {stat.label}
              </p>

              {/* Statistics value */}
              <p
                className="
                  text-[1.7575rem]
                  font-bold
                  leading-[2.109375rem]
                  tracking-[-0.025em]
                  text-[#0F172A]
                "
              >
                {stat.value}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
};

// Export the reusable statistics card component.
export default StatCards;