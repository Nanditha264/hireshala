import React from "react";
import BannerCTA from "./BannerCTA";

/**
 * Unified BannerCard Component
 * Renders candidate dashboard promotional banners using a single clean JSX tree.
 */
const BannerCard = ({ data }) => {
  const {
    variant = 1,
    titlePart1,
    titlePart2,
    titlePart2Color = "#FE9A00",
    subPart1,
    subPart2,
    description,
    ctaTo,
    ctaLabel,
    backgroundStyle,
    backgroundImages,
    hasDotGrid,
    featureItems,
    pills,
    highlightsTitle,
    highlightsSubtitle,
    highlights,
    highlightSections,
  } = data;

  const ctaBtnClass =
    variant === 1
      ? "inline-flex items-center justify-between w-[171px] md:w-[217px] h-[32px] md:h-[46px] px-4 md:px-5 py-2 bg-white rounded-full gap-2 shadow-md hover:bg-slate-50 transition-all hover:scale-[1.02] active:scale-[0.98] group/btn shrink-0"
      : "inline-flex md:flex items-center justify-between w-[170px] md:w-[195px] h-[34px] md:h-[46px] bg-white rounded-full md:rounded-[27px] px-3.5 md:px-[10px] md:pl-[24px] transition-transform hover:scale-105 active:scale-95 group shrink-0 shadow-md md:shadow-lg";

  const ctaTextClass =
    variant === 1
      ? "font-inter font-bold text-[10px] md:text-[14px] leading-[15px] md:leading-normal text-[#1E3A8A] md:text-[#FF9900] uppercase text-center tracking-normal whitespace-nowrap"
      : "font-inter font-bold text-[14px] leading-[20px] text-[#1E3A8A] whitespace-nowrap";

  const ctaIconBgClass =
    variant === 1
      ? "w-4 h-4 md:w-[26px] md:h-[26px] rounded-full bg-transparent md:bg-[#FF9900] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform shrink-0"
      : "w-5.5 h-5.5 md:w-7 md:h-7 rounded-full bg-[#1E3A8A] flex items-center justify-center shrink-0 ml-1.5 md:ml-0 group-hover:translate-x-0.5 transition-transform";

  const ctaIconClass =
    variant === 1
      ? "w-3.5 h-3.5 md:w-3.5 md:h-3.5 text-[#1E3A8A] md:text-white stroke-[2.5]"
      : "w-3 h-3 md:w-4 md:h-4 text-white";

  return (
    <div
      className="relative w-full h-[269px] md:h-[315px] rounded-[16px] md:rounded-xl overflow-hidden cursor-default shadow-xl font-inter shrink-0 select-none p-3.5 sm:p-4 md:p-0"
      style={backgroundStyle}
    >
      {/* Dynamic Background Image Layers */}
      {backgroundImages?.map((img) => (
        <picture key={img.src || img.srcset} className={img.pictureClass}>
          {img.srcset && <source media="(min-width: 768px)" srcSet={img.srcset} />}
          <img
            src={img.src}
            alt=""
            aria-hidden="true"
            className={img.imgClass}
          />
        </picture>
      ))}

      {/* Decorative Dot Grid Pattern */}
      {hasDotGrid && (
        <div className="absolute top-[12px] right-[12px] pointer-events-none z-30 grid grid-cols-6 md:grid-cols-7 gap-x-[8px] md:gap-x-[12px] gap-y-[6px] md:gap-y-[10px]">
          {Array.from({ length: 42 }).map((_, i) => (
            <span
              key={`dot-grid-cell-${i + 1}`}
              className="w-[3px] md:w-[4px] h-[3px] md:h-[4px] rounded-full bg-white/80"
            />
          ))}
        </div>
      )}

      {/* Main Content Layout Container */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between md:flex-row md:items-center px-0.5 md:px-9 py-0.5 md:py-6">
        
        {/* LEFT SIDE: HEADINGS, DESCRIPTION, FEATURES & CTA */}
        <div className="flex flex-col justify-start md:justify-between gap-2.5 md:gap-0 h-full max-w-[217px] sm:max-w-[340px] md:max-w-[560px]">
          <div className="flex flex-col gap-1.5 md:gap-2">
            <h1 className="w-full text-[18px] sm:text-[20px] md:text-[40px] font-black tracking-[-0.5px] md:tracking-normal leading-tight md:leading-[47px] uppercase">
              <span className="text-white">{titlePart1}&nbsp;</span>
              <span style={{ color: titlePart2Color }}>{titlePart2}</span>
            </h1>

            {subPart1 && (
              <h2 className="w-full text-[18px] md:text-[26px] font-bold md:font-extrabold tracking-normal md:tracking-tight leading-tight flex flex-col">
                <span className="text-white">{subPart1}</span>
                <span style={{ color: titlePart2Color }}>{subPart2}</span>
              </h2>
            )}

            {description && (
              <p className="w-full text-[10px] md:text-[14px] font-light md:font-medium leading-[13.75px] md:leading-[19.5px] text-[#DBEAFE] md:text-[#FFFFFF99] mt-0.5">
                {description}
              </p>
            )}
          </div>

          {/* Feature Items Row if present */}
          {featureItems && (
            <div className="flex flex-col md:flex-row items-start md:items-center gap-1.5 md:gap-[20px] my-0.5 md:my-0">
              {featureItems.map((feat) => (
                <div key={feat.line1} className="flex items-center gap-2.5 md:gap-3 shrink-0 md:w-[263px]">
                  <div className="w-8 h-8 md:w-[42px] md:h-[37px] rounded-xl md:rounded-none bg-[#0F2B7A] md:bg-transparent border md:border-0 border-[#1D4ED8]/40 flex items-center justify-center shrink-0 shadow-sm md:shadow-none">
                    <img src={feat.icon} alt="" aria-hidden="true" className="w-4 h-4 md:w-full md:h-full object-contain" />
                  </div>
                  <div>
                    <p className="font-bold md:font-medium text-[11px] md:text-[14px] text-white leading-tight md:leading-[19px]">
                      {feat.line1}
                    </p>
                    <p className="font-normal md:font-medium text-[9px] md:text-[14px] text-[#94A3B8] md:text-white leading-tight md:leading-[19px]">
                      {feat.line2}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA Button */}
          <div className="mt-2 md:mt-4">
            <BannerCTA
              to={ctaTo}
              label={ctaLabel}
              className={ctaBtnClass}
              textClassName={ctaTextClass}
              iconBgClassName={ctaIconBgClass}
              iconClassName={ctaIconClass}
            />
          </div>

          {/* Program Pills if present */}
          {pills && (
            <div className="flex items-center gap-2 md:gap-[10px] pt-1 md:pt-0">
              {pills.map((text) => (
                <span
                  key={text}
                  className="inline-flex items-center justify-center text-white shrink-0 px-4 md:px-5 py-1 rounded-full border border-white/40 bg-transparent text-[11px] md:text-[15px] font-normal"
                >
                  {text}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SIDE: GLASS HIGHLIGHT CARD */}
        {highlights && (
          <div className="hidden md:flex absolute z-20 top-[27px] right-[80px] md:right-[110px] lg:right-[131px] flex-col items-start select-none w-[288px] h-[259px] gap-[13px]">
            <div>
              <h3 className="w-[251px] h-[19px] text-[22px] font-semibold leading-[18.7px] flex items-center">
                <span className="text-white">{highlightsTitle}&nbsp;</span>
                <span className="text-[#FF9900]">{highlightsSubtitle}</span>
              </h3>
              <p className="w-[288px] h-[23px] text-[16px] font-medium leading-[22.8px] text-white flex items-center mt-1">
                Program Highlights
              </p>
            </div>

            <div className="flex flex-col justify-around rounded-[12px] backdrop-blur-md overflow-hidden w-[231px] h-[194px] p-2.5 gap-2.5 bg-white/10 border border-white/40">
              {highlights.map((item) => (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                    <img src={item.icon} alt={item.alt} className="w-4 h-4 object-contain" />
                  </div>
                  <div className="flex flex-col justify-center text-white">
                    <span className="font-medium text-[12px] leading-[16px]">{item.title}</span>
                    <span className="font-medium text-[10px] leading-[16px]">{item.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {highlightSections && (
          <div className="hidden md:flex flex-col justify-around rounded-[35px] overflow-hidden select-none px-6 py-5 w-[311px] h-[254px] bg-white/[0.07] border-2 border-[#1A0C9C]/60 backdrop-blur-md shadow-[0_0_40px_10px_#1A0C9C66]">
            {highlightSections.map((section) => (
              <div key={section.title} className="flex flex-col shrink-0 w-[279px] gap-2">
                <div className="flex items-center gap-2 h-6 text-white font-semibold shrink-0">
                  <div className="w-[17px] h-[17px] rounded border border-white flex items-center justify-center text-[10px] shrink-0">
                    ✓
                  </div>
                  <span className="font-semibold text-[16px] leading-[24px] text-white">
                    {section.title}
                  </span>
                </div>

                <ul className="flex flex-col w-[279px] gap-[6px] text-white/90 pl-6">
                  {section.items.map((item) => (
                    <li key={item} className="list-disc font-semibold text-[12px] leading-[18px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default BannerCard;
