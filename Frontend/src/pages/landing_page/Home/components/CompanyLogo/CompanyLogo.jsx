import React from "react";
import LogoOrbit from "./LogoOrbit";

const CompanyLogo = () => {
  return (
    <section className="w-full bg-white overflow-hidden py-6 sm:py-10 md:py-12">
      <div className="mx-auto max-w-[1444px] px-3 sm:px-8 lg:px-12">
        {/* Header with blue connecting gradient lines & dots */}
        <div className="mb-6 sm:mb-8 md:mb-10 text-center">
          <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6">
            {/* Left connecting line with dot */}
            <div className="flex items-center flex-1 min-w-[20px] max-w-[60px] sm:max-w-[180px] md:max-w-[240px]">
              <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#0049C5]/40 to-[#0049C5]" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#0049C5] shrink-0" />
            </div>

            {/* Heading - Inter, Bold, #000000 & #0049C5 */}
            <h2 className="font-inter font-bold text-[14px] xs:text-[16px] sm:text-[30px] md:text-[36px] text-[#000000] tracking-tight whitespace-nowrap leading-tight shrink-0">
              Connecting Talent To{" "}
              <span className="text-[#0049C5]">Opportunities</span>
            </h2>

            {/* Right connecting line with dot */}
            <div className="flex items-center flex-1 min-w-[20px] max-w-[60px] sm:max-w-[180px] md:max-w-[240px]">
              <div className="w-1.5 h-1.5 rounded-full bg-[#0049C5] shrink-0" />
              <div className="h-[1.5px] w-full bg-gradient-to-r from-[#0049C5] via-[#0049C5]/40 to-transparent" />
            </div>
          </div>

          {/* Subtitle - Inter, Regular, #444653 */}
          <p className="font-inter font-normal text-[9px] min-[400px]:text-[10px] sm:text-[11px] md:text-[12px] text-[#444653] tracking-wide mt-1 sm:mt-1.5 opacity-90">
            Explore Opportunities Across Industries.
          </p>


        </div>

        {/* Moving Logo Orbit track animation */}
        <LogoOrbit />

        {/* Footer "And many more..." divider line */}
        <div className="mt-4 sm:mt-6 flex items-center justify-center max-w-5xl mx-auto px-4">
          <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-gray-300 to-gray-400" />
          <span className="px-4 font-inter font-normal text-[13px] sm:text-[15px] text-[#444653] tracking-wide whitespace-nowrap">
            And many more...
          </span>
          <div className="h-[1.5px] flex-1 bg-gradient-to-r from-gray-400 via-gray-300 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default CompanyLogo;






