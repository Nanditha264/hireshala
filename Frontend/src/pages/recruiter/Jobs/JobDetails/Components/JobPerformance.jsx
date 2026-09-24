
import eyeIcon from "../../../../../assets/images/eye.svg";
import cursorIcon from "../../../../../assets/images/cursor.svg";
import appIcon from "../../../../../assets/images/app-icon.svg";
import circleTickIcon from "../../../../../assets/images/circle-tick.svg";

/**
 * JobPerformance Component
 *
 * Responsive layout matching Figma:
 * - Desktop: 4 columns side-by-side with icon on the left of the text block.
 * - Mobile: 2x2 grid.
 */
const JobPerformance = ({ performance = {}, title = "Job Performance" }) => {
  const perfObj = performance || {};
  const {
    impressions = 0,
    clicks = 0,
    startedApps = 0,
    finishedApps = 0,
  } = perfObj;

  const metrics = [
    {
      id: "impressions",
      label: "Impressions",
      value: impressions,
      icon: eyeIcon,
      barColor: "bg-gradient-to-r from-[#A855F7] to-[#CBD5E1]",
    },
    {
      id: "clicks",
      label: "Clicks",
      value: clicks,
      icon: cursorIcon,
      barColor: "bg-gradient-to-r from-[#2563EB] to-[#CBD5E1]",
    },
    {
      id: "started-apps",
      label: "Started Apps",
      value: startedApps,
      icon: appIcon,
      barColor: "bg-gradient-to-r from-[#EA580C] to-[#CBD5E1]",
    },
    {
      id: "finished-apps",
      label: "Finished Apps",
      value: finishedApps,
      icon: circleTickIcon,
      barColor: "bg-gradient-to-r from-[#059669] to-[#CBD5E1]",
    },
  ];

  return (
    <section className="w-full md:bg-white rounded-[20px] md:border md:border-[#E2E8F0] pt-0 md:pt-[30px] md:px-[31px] pb-2 md:pb-[26px] box-border md:shadow-sm">
      <h2 className="font-inter font-bold text-[16px] leading-[22px] md:font-semibold md:text-[20px] md:leading-[16px] text-[#000000] mb-2 md:mb-6">
        {title}
      </h2>

      <div className="grid grid-cols-[45%_55%] md:grid-cols-4 relative pl-3 md:pl-0">
        {metrics.map((metric, idx) => {
          const isMobileRightCol = idx % 2 === 1;
          const isDesktopLastCol = idx === 3;

          return (
            <div
              key={metric.id}
              className={`
                relative flex justify-start md:justify-center py-3 md:py-5
                ${!isMobileRightCol ? "border-r border-[#E2E8F0] pr-5 md:pr-0" : "pl-5 md:pl-0"}
                ${!isDesktopLastCol ? "md:border-r md:border-[#E2E8F0]" : "md:border-r-0"}
              `}
            >
              <div className="grid grid-cols-[auto_1fr] gap-x-1.5 md:gap-x-7 gap-y-1 md:gap-y-2 items-center md:items-start w-max md:mx-auto h-full">

                {/* Icon Container (Mobile: Row 1 Col 1 | Desktop: Row 1-3 Col 1) */}
                <div className="col-start-1 col-end-2 row-start-1 row-end-2 md:row-span-3 flex items-center justify-center w-[16px] h-[16px] md:w-[31px] md:h-[22px] md:self-center md:mb-12">
                  <img
                    src={metric.icon}
                    alt=""
                    className="w-full h-full object-contain brightness-0 drop-shadow-[0_0_0.5px_rgba(0,0,0,1)]"
                  />
                </div>

                {/* Label (Mobile: Row 1 Col 2 | Desktop: Row 1 Col 2) */}
                <div className="col-start-2 col-end-3 row-start-1 row-end-2 flex items-center md:items-end">
                  <span className="font-inter font-normal text-[11px] md:font-medium md:text-[20px] leading-none md:leading-[16px] text-[#64748B]">
                    {metric.label}
                  </span>
                </div>

                {/* Value (Mobile: Row 2 Col 1-3 | Desktop: Row 2 Col 2) */}
                <div className="col-start-1 col-end-3 md:col-start-2 md:col-end-3 row-start-2 row-end-3 flex items-center md:items-start md:mt-2">
                  <span className="font-inter font-semibold md:font-medium text-[20px] leading-none md:leading-[22px] text-[#0F172A]">
                    {metric.value}
                  </span>
                </div>

                {/* Colored accent bar (Mobile: Row 3 Col 1-3 | Desktop: Row 3 Col 2) */}
                <div className="col-start-1 col-end-3 md:col-start-2 md:col-end-3 row-start-3 row-end-4 flex items-center md:items-start mt-0.5 md:mt-0 md:mb-2">
                  <div
                    className={`h-[3px] md:h-[2px] w-[90px] md:w-[70px] rounded-full ${metric.barColor}`}
                    aria-hidden="true"
                  />
                </div>

              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default JobPerformance;
