import React from "react";
import { ArrowRight } from "lucide-react";
import { PREMIUM_FEATURES } from "../constants/programContent";
import FeatureColumn from "../../../../landing_page/Premium/components/FeatureColumn";

export default function UnlockYourFuture({ onApply, isSidebarOpen = true }) {
  // When sidebar is collapsed (!isSidebarOpen), add extra spacing between Column 1 & Column 2
  const pointsMargin = isSidebarOpen
    ? "sm:ml-6 lg:ml-8 xl:ml-10"
    : "sm:ml-10 lg:ml-14 xl:ml-16";

  const columnGap = isSidebarOpen
    ? "gap-2 sm:gap-4 lg:gap-5 xl:gap-6"
    : "gap-2 sm:gap-10 lg:gap-14 xl:gap-16";

  return (
    <section className="w-full bg-white -mt-8 pt-0 pb-12 md:-mt-12 md:pb-16">
      <div className="max-w-[1360px] mx-auto px-4">

        {/* Heading — 30px/36px, uppercase, #0F44B8 */}
        <div className="flex flex-col items-center">
          <h3 className="font-bold uppercase text-center text-[#0F44B8] text-[22px] leading-[28px] sm:text-[26px] sm:leading-[32px] lg:text-[30px] lg:leading-[36px] tracking-[0.75px]">
            Unlock Your Future
          </h3>

          {/* Gradient rule — 358px, 1px, #0F44B8 → white */}
          <div className="mt-2 h-px w-full max-w-[358px] bg-gradient-to-r from-[#0F44B8] to-white" />
        </div>

        {/* Container — radius 24, outer + inset shadow */}
        <div className="mt-10 w-full min-h-[227px] rounded-[24px] bg-[#FFFFFF01] shadow-[0px_10px_10px_4px_#6B62624D,inset_0px_10px_10px_0px_#6B62624D] flex items-center px-4 sm:px-8 lg:px-10 py-6 sm:py-8">

          <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6 min-w-0">

            {/* Price */}
            <div className="shrink-0 flex flex-col items-start">
              <p className="ml-2 sm:ml-6 text-[12px] font-bold tracking-widest text-[#E8B10E] leading-[20px]">
                PREMIUM ACCESS
              </p>
              <p className="mt-1 sm:mt-2 w-full sm:w-[168px] font-extrabold text-[#001A3D] text-[34px] leading-[40px] sm:text-[42px] sm:leading-[47px] lg:text-[52px] lg:leading-[56px] tracking-[0px]">
                ₹10,000
              </p>
            </div>

            {/* Points — 2 separate flex columns, extra gap between columns on sidebar collapse */}
            <div className={`grow min-w-0 flex flex-col sm:flex-row items-start sm:items-center justify-start transition-all duration-300 ${columnGap} ${pointsMargin}`}>
              <FeatureColumn items={PREMIUM_FEATURES.slice(0, 2)} />
              <FeatureColumn items={PREMIUM_FEATURES.slice(2)} />
            </div>

            {/* CTA — destination set by the page's handleApply */}
            <button
              type="button"
              onClick={onApply}
              className="shrink-0 inline-flex items-center justify-center gap-1.5 h-[58px] sm:h-[68px] px-6 sm:px-8 py-4 sm:py-5 rounded-[16px] bg-gradient-to-r from-[#D4A42F] to-[#F2C331] shadow-lg cursor-pointer"
            >
              <span className="font-black text-[18px] sm:text-[20px] leading-[28px] text-[#001A3D] whitespace-nowrap">
                Apply Now
              </span>
              <ArrowRight size={20} className="text-[#001A3D]" strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}