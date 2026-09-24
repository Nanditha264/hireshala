import React from "react";

export default function HeroSection() {
  return (
    <section className="text-center max-w-4xl mx-auto px-4 pt-6 sm:pt-10 lg:pt-14">

      {/* Badge — 14px/20px #051A93, translucent pill + inset shadow.
          Mobile scales down to 11px / 26px tall. */}
      <span className="inline-flex items-center justify-center h-[26px] sm:h-[30px] px-3 sm:px-4 py-1 rounded-full border border-[#FFFFFF1A] bg-[#FFFFFF0D] text-[11px] leading-[16px] sm:text-[14px] sm:leading-[20px] font-normal text-[#051A93] shadow-[0px_4px_4px_0px_#00000040,inset_0px_2px_4px_0px_#00000040]">
        Bridging Potential &amp; Reality
      </span>

      {/* Heading — 64px/80px, -1.28px tracking.
    Mobile: -mx-4 cancels the section's px-4; vw size scales with the screen. */}
<h2 className="mt-5 sm:mt-8 -mx-4 sm:mx-auto px-0 font-bold text-center text-[#0A2472] text-[9.5vw] leading-[1.15] tracking-[-0.03em] sm:text-[46px] sm:leading-[58px] lg:text-[64px] lg:leading-[80px] sm:tracking-[-1.28px] max-w-[978px]">
  Real Outcome Comes<br className="sm:hidden" /> From
  <span className="block text-[#E9AC11]">Real Work Exposure</span>
</h2>

      {/* Description — 18px/28.8px #4F5055, forced 3 lines.
    Mobile: same three lines, sized in vw, tighter line spacing. */}
<p className="mt-4 sm:mt-6 font-normal text-center text-[#4F5055] text-[2.5vw] leading-[1.5] sm:text-[16px] sm:leading-[26px] lg:text-[18px] lg:leading-[28.8px] max-w-none sm:max-w-[900px] mx-auto">
  HireShala is India's most focused internship and mentorship ecosystem,
  <br />
  designed to transform academic learning into industry success through 
  <br />
  hands-on projects and professional networking.
</p>
    </section>
  );
}