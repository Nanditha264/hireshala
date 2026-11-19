
import { useState } from "react";
import BannerCTA from "./BannerCTA";
import useProgramPricing from "../../../../hooks/useProgramPricing";
import ProgramDisabledModal from "../../../../components/ProgramDisabledModal";

import banner1Effect from "../../../../assets/icons/banner_1_effect.svg";
import rectangle62 from "../../../../assets/icons/Rectangle 62.svg";
import rectangle62Mobile from "../../../../assets/icons/Rectangle 62 (1).svg";
import rectangle63 from "../../../../assets/icons/Rectangle 63.svg";
import rectangle63Mobile from "../../../../assets/icons/Rectangle 63 (1).svg";
import buildingOfficeIcon from "../../../../assets/icons/buildingOffice.svg";
import group201Icon from "../../../../assets/icons/Group 201.svg";
import calendarDotsIcon from "../../../../assets/icons/CalendarDots.svg";
import chartBarIcon from "../../../../assets/icons/ChartBar.svg";

/**
 * Banner1 Component - Corporate Launchpad
 */
const Banner1 = () => {
  const { corporateLaunchpad } = useProgramPricing();
  const [disabledModalOpen, setDisabledModalOpen] = useState(false);
  const isAvailable = corporateLaunchpad ? corporateLaunchpad.isActive !== false : true;

  const rawDuration = String(corporateLaunchpad?.programDuration || "12-month");
  const durationText = rawDuration.toLowerCase().includes("month")
    ? rawDuration
    : `${rawDuration}-month`;
  const durationTitle = rawDuration.toLowerCase().includes("month")
    ? rawDuration
    : `${rawDuration} - Month`;

  const handleCtaClick = () => {
    if (!isAvailable) {
      setDisabledModalOpen(true);
    }
  };

  return (
    <div className="relative w-full h-[269px] md:h-[315px] rounded-[16px] overflow-hidden cursor-default shadow-xl font-inter shrink-0 select-none bg-[#010B26]">
      {/* Large Blue Gradient Shape (Rectangle 63) */}
      <picture className="absolute top-0 -left-6 md:left-0 z-0 pointer-events-none select-none">
        <source media="(min-width: 768px)" srcSet={rectangle63} />
        <img
          src={rectangle63Mobile}
          alt="Corporate Launchpad Background Vector"
          className="w-[291px] sm:w-[320px] md:w-[640px] h-[269px] md:h-[315px] object-cover object-left md:object-none opacity-100"
        />
      </picture>

      {/* Dark Blue Curved Shape (Rectangle 62) */}
      <picture className="absolute bottom-0 right-0 z-10 pointer-events-none select-none">
        <source media="(min-width: 768px)" srcSet={rectangle62} />
        <img
          src={rectangle62Mobile}
          alt="Dark Blue Background Accent"
          className="w-[105px] md:w-[281px] h-[134px] md:h-[225px] opacity-100"
        />
      </picture>

      {/* Banner 1 Glowing Right Vector Graphic */}
      <img
        src={banner1Effect}
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute top-0 right-0 h-[269px] md:h-[315px] w-auto pointer-events-none select-none z-20"
      />

      {/* Decorative Dot Grid Pattern */}
      <div className="absolute top-[12px] right-[12px] pointer-events-none z-30 grid grid-cols-6 md:grid-cols-7 gap-x-[8px] md:gap-x-[12px] gap-y-[6px] md:gap-y-[10px]">
        {Array.from({ length: 42 }).map((_, i) => {
          const dotKey = `banner1-dot-${i}`;
          return (
            <span
              key={dotKey}
              className="w-[3px] md:w-[4px] h-[3px] md:h-[4px] rounded-full bg-white/80"
            />
          );
        })}
      </div>

      {/* Main Content Layout Container */}
      <div className="relative z-10 w-full h-full flex items-center justify-between px-4 py-3 sm:px-5 sm:py-4 md:px-9 md:py-6">
        
        {/* ================= LEFT SIDE: HEADINGS, DESCRIPTION & CTA ================= */}
        <div className="flex flex-col justify-start md:justify-between gap-2.5 md:gap-0 h-full max-w-[217px] sm:max-w-[340px] md:max-w-[521px]">
          <div className="flex flex-col gap-1.5 md:gap-2">
            {/* Title (Figma: 40px, font-900 Black, 521px width x 54px height) */}
            <h1 className="w-[217px] md:w-[521px] md:h-[54px] text-[20px] md:text-[40px] font-black font-inter tracking-[-0.5px] md:tracking-normal leading-[28px] md:leading-[47px] flex flex-col sm:flex-row shrink-0 uppercase">
              <span className="text-white">CORPORATE</span>
              <span className="text-[#FE9A00] sm:ml-2">LAUNCHPAD</span>
            </h1>

            {/* Subtitle (Figma: 24px, font-600 SemiBold, 36px line-height, 343px width x 72px height) */}
            <h2 className="w-[217px] md:w-[343px] md:h-[72px] text-[18px] md:text-[24px] font-bold md:font-semibold font-inter tracking-normal md:tracking-normal leading-[28px] md:leading-[36px] flex flex-col shrink-0">
              <span className="text-white">Launch Your Career.</span>
              <span className="text-[#FE9A00]">Make Real Impact.</span>
            </h2>

            {/* Description (Figma: 14px, font-500 Medium, 18px line-height, #FFFFFF, 335px width x 54px height) */}
            <p className="w-[217px] md:w-[335px] md:h-[54px] text-[10px] md:text-[14px] font-light md:font-medium leading-[13.75px] md:leading-[18px] text-[#DBEAFE] md:text-white font-inter shrink-0">
              A {durationText} career acceleration journey that gives you real-world experience, industry exposure, and the skills employers value.
            </p>
          </div>

          {/* CTA Button */}
          <div className="mt-3.5 md:mt-4">
            <BannerCTA
              to="/student/go-premium/corporate-launchpad"
              onClick={!isAvailable ? handleCtaClick : undefined}
              label={isAvailable ? "START YOUR JOURNEY" : "PROGRAM NOTICE"}
              className="inline-flex items-center justify-between w-[171px] md:w-[205px] h-[32px] md:h-[30px] px-4 md:px-[12px] py-2 md:py-[4px] bg-white rounded-full md:rounded-[25px] gap-2 md:gap-[10px] shadow-md md:shadow-[0px_0px_4px_4px_#EAB30840] hover:bg-slate-50 transition-all hover:scale-[1.02] active:scale-[0.98] group/btn shrink-0"
              textClassName="font-inter font-bold md:font-extrabold text-[10px] md:text-[13px] leading-[15px] md:leading-none text-[#1E3A8A] md:text-[#FF9900] uppercase text-center tracking-normal whitespace-nowrap"
              iconBgClassName="w-4 h-4 md:w-5 md:h-5 rounded-full bg-transparent md:bg-[#FF9900] flex items-center justify-center group-hover/btn:translate-x-0.5 transition-transform shrink-0"
              iconClassName="w-3.5 h-3.5 md:w-3 md:h-3 text-[#1E3A8A] md:text-white stroke-[2.5]"
            />
          </div>
        </div>

        {/* ================= RIGHT SIDE: PROGRAM HIGHLIGHTS ================= */}
        <div 
          className="absolute z-10 hidden md:flex flex-col items-start select-none transition-all duration-300"
          style={{
            width: '288px',
            height: '259px',
            top: '27px',
            right: '131px',
            gap: '13px',
            opacity: 1,
          }}
        >
          <div>
            <h3 className="w-[251px] h-[19px] text-[22px] font-semibold leading-[18.7px] font-inter flex items-center shrink-0">
              <span className="text-white">Real Work&nbsp;</span>
              <span className="text-[#FF9900]">Real Impact.</span>
            </h3>
            <p className="w-[288px] h-[23px] text-[16px] font-medium leading-[22.8px] text-[#FFFFFF] font-inter flex items-center shrink-0 mt-1">
              Program Highlights
            </p>
          </div>

          <div 
            className="flex flex-col justify-around rounded-[12px] backdrop-blur-md overflow-hidden select-none shrink-0"
            style={{
              width: '231px',
              height: '194px',
              borderRadius: '12px',
              paddingTop: '4px',
              paddingRight: '10px',
              paddingBottom: '4px',
              paddingLeft: '10px',
              gap: '10px',
              background: '#FFFFFF1A',
              border: '0.5px solid rgba(255, 255, 255, 0.4)',
            }}
          >
            {[
              { icon: calendarDotsIcon, title: durationTitle, subtitle: "Career Accelerator", alt: durationTitle },
              { icon: buildingOfficeIcon, title: "Corporate Environment", subtitle: "Exposure", alt: "Corporate Environment" },
              { icon: group201Icon, title: "Practical Workspace", subtitle: "Experience", alt: "Practical Workspace" },
              { icon: chartBarIcon, title: "Career Growth &", subtitle: "Professional Development", alt: "Career Growth" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3">
                <div className="w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <img src={item.icon} alt={item.alt} className="w-4 h-4 object-contain" />
                </div>
                <div className="flex flex-col justify-center text-white font-inter" style={{ width: '148.78px', height: '35.50px' }}>
                  <span className="font-medium text-[12px] leading-[16px] text-white">{item.title}</span>
                  <span className="font-medium text-[10px] leading-[16px] text-white">{item.subtitle}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <ProgramDisabledModal
        isOpen={disabledModalOpen}
        onClose={() => setDisabledModalOpen(false)}
        programName={corporateLaunchpad?.name || "Corporate Launchpad"}
        message={
          corporateLaunchpad?.disabledDescription ||
          "Corporate Launchpad registrations are currently paused for this cohort."
        }
      />
    </div>
  );
};

export default Banner1;