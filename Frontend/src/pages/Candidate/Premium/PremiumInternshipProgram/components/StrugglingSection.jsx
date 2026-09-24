import React from "react";
import { HandHeart } from "lucide-react";
import RotatingTiles from "./RotatingTiles";
import { PROGRAM_CARDS } from "../constants/programContent";

export default function StrugglingSection({ onHelp }) {
  return (
    <section className="w-full bg-white pt-8 sm:pt-0 pb-12 md:pt-0 md:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:pl-4 lg:pr-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        {/* Left: card — 532x411, radius 44, outer + inset shadow.
            Mobile: 28px radius, no forced height, tighter padding. */}
        <div className="w-full max-w-[532px] min-h-0 sm:min-h-[411px] rounded-[28px] sm:rounded-[44px] bg-[#FFFFFF01] shadow-[0px_10px_10px_0px_#6C6C6C4D,inset_0px_10px_10px_0px_#6C6C6C4D] flex flex-col justify-center px-6 sm:pl-[46px] sm:pr-8 py-8 sm:py-10">

          <div className="w-full max-w-[482px]">
            <h3 className="font-bold text-[#0049C5] text-[24px] leading-[32px] sm:text-[34px] sm:leading-[42px] lg:text-[40px] lg:leading-[48px] tracking-[1px] max-w-[462px]">
              Struggling to find an internship?
            </h3>

            <p className="mt-4 sm:mt-6 font-normal text-[13px] leading-[24px] sm:text-[15px] sm:leading-[27px] lg:text-[16px] lg:leading-[30px] text-[#475569] text-left sm:text-justify max-w-[477px]">
              Join the Hireshala Internship Program and get dedicated support
              throughout your internship selection process. Our team helps you
              connect with partner companies and guides you at every step,
              increasing your chances of securing an{" "}
              <span className="text-[#2563EB]">internship opportunity within 30 days.</span>
            </p>

            <button
              type="button"
              onClick={onHelp}
              className="mt-6 sm:mt-8 inline-flex items-center h-[35px] px-4 py-2 gap-2 rounded-full border border-[#FACC15] bg-gradient-to-r from-[#FFD166] to-[#B8860B] shadow-[0px_1px_2px_0px_#0000000D] text-white text-[11px] sm:text-[13px] font-bold tracking-wider cursor-pointer"
            >
              <HandHeart size={16} />
              WE'RE HERE TO HELP
            </button>
          </div>
        </div>

        {/* lg and up: full-size rotation */}
        <div className="hidden lg:block">
          <RotatingTiles
            tiles={PROGRAM_CARDS}
            ghosts={[
              { x: 30,  y: 225  },  // next up — bottom (205 tall + 20 gap)
              { x: 320, y: 0    },  // two away — right (300 wide + 20 gap)
              { x: 30,  y: -225 },  // just left centre — top
            ]}
            heightClassName="h-[660px]"
          />
        </div>

        {/* Below lg: same rotation, smaller tile and tighter offsets */}
        <div className="lg:hidden">
          <RotatingTiles
            tiles={PROGRAM_CARDS}
            tileClassName="!w-[260px] !h-[180px]"
            ghosts={[
              { x: 20,  y: 200  },  // bottom (180 tall + 20 gap)
              { x: 210, y: 0    },  // right  (260 wide, partly clipped)
              { x: 20,  y: -200 },  // top
            ]}
            heightClassName="h-[300px]"
          />
        </div>
      </div>
    </section>
  );
}