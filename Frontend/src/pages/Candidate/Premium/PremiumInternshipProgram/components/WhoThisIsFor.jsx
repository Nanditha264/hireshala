import React from "react";
import RotatingTiles from "./RotatingTiles";
import { AUDIENCE_CARDS } from "../constants/programContent";

export default function WhoThisIsFor() {
  return (
    <section className="w-full bg-white pt-0 pb-12 md:pt-2 md:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:pl-4 lg:pr-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

        {/*
          Left: rotating tiles (lg and up).
          Mirrored ghosts — the next card waits on the LEFT and slides into
          centre, then exits upward. Offsets are card size + 45px gap:
          290 wide + 45 = 335, 200 tall + 45 = 245.
        */}
     <div className="hidden lg:block">
  <RotatingTiles
    tiles={AUDIENCE_CARDS}
    tileClassName="!w-[290px] !h-[200px] [&_p]:!text-[16px]"
    ghosts={[
      { x: -25,  y: -220 },  // next up — top    (200 tall + 20 gap)
      { x: -310, y: 0    },  // two away — left  (290 wide + 20 gap)
      { x: -25,  y: 220  },  // just left centre — bottom
    ]}
    heightClassName="h-[640px]"
  />
</div>

        {/* Below lg: same rotation, smaller tile and mirrored offsets.
            Sits below the text card on mobile. */}
        <div className="order-2 lg:order-none lg:hidden">
          <RotatingTiles
            tiles={AUDIENCE_CARDS}
            tileClassName="!w-[260px] !h-[180px] [&_p]:!text-[15px]"
            ghosts={[
              { x: -20,  y: -200 },  // top    (180 tall + 20 gap)
              { x: -210, y: 0    },  // left   (260 wide, partly clipped)
              { x: -20,  y: 200  },  // bottom
            ]}
            heightClassName="h-[300px]"
          />
        </div>

        {/* Right: card — 449x315, radius 44, outer + inset shadow.
            Mobile: sits first, narrower, 24px radius, centred heading. */}
        <div className="order-1 lg:order-none w-full max-w-[330px] sm:max-w-[449px] min-h-0 sm:min-h-[315px] rounded-[24px] sm:rounded-[44px] bg-[#FFFFFF01] shadow-[0px_10px_10px_0px_#6C6C6C4D,inset_0px_10px_10px_0px_#6C6C6C4D] flex items-center justify-center pt-7 pb-5 px-5 sm:px-6 sm:py-8 mx-auto lg:mx-0 lg:ml-16 lg:-mt-16">

          <div className="w-full max-w-[280px] sm:max-w-[388px] mx-auto">
            <h3 className="font-bold text-center sm:text-left text-[#0049C5] text-[31px] leading-[38px] sm:text-[45px] sm:leading-[52px] lg:text-[50px] lg:leading-[62px] tracking-[-0.3px]">
              Who this is for?
            </h3>

            {/* Mobile: centred with a ragged edge.
                sm and up: justified, including the last line. */}
            <p className="mt-3 sm:mt-5 font-normal text-center [text-align-last:center] sm:text-justify sm:[text-align-last:justify] text-[#2F4057] text-[3.5vw] leading-[1.55] sm:text-[18px] sm:leading-[28px] lg:text-[20px] lg:leading-[30px]">
              The Internship Program is designed for students, fresh graduates,
              and career starters looking to build their practical skills and
              land their major career break.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}