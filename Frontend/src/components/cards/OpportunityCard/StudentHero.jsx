import React from "react";

export default function StudentHero({ title, subtitle }) {
  return (
    <section className="relative w-full min-h-[130px] sm:min-h-[160px] md:h-[200px] bg-gradient-to-b from-[#0046BD] to-[#012C7A] overflow-hidden flex items-center px-0 py-5 sm:py-6 md:py-0">
      {/* Abstract illustration — exact Figma values, vertically centred */}
      <div className="absolute right-4 sm:right-6 md:right-[72px] top-1/2 -translate-y-1/2 pointer-events-none">
  <div className="relative w-[90px] h-[65px] sm:w-[105px] sm:h-[75px] md:w-[123px] md:h-[88px] rounded-[16px] bg-[#60A5FA4D]">
    <div className="absolute left-[40px] sm:left-[48px] md:left-[56px] top-[-28px] sm:top-[-34px] md:top-[-40px] w-[65px] h-[42px] sm:w-[76px] sm:h-[48px] md:w-[88px] md:h-[56px] rounded-[12px] bg-[#93C5FD66]" />

    <div className="absolute left-[-14px] sm:left-[-16px] md:left-[-19px] top-[36px] sm:top-[42px] md:top-[50px] w-[36px] h-[36px] sm:w-[42px] sm:h-[42px] md:w-[48px] md:h-[48px] rounded-full bg-[#BFDBFE80]" />
  </div>
</div>

      {/* Hero text — indented 56px; self-start + md:pt-* lifts only this block */}
      <div className="relative z-10 self-start ml-4 sm:ml-6 md:ml-14 md:pt-6 lg:pt-7 w-[220px] sm:w-[280px] md:w-auto">
  <h1 className="font-semibold text-white text-[19px] leading-[27px] sm:text-[22px] sm:leading-[32px] md:text-[25px] md:leading-[48px] md:max-w-[732px] tracking-[0px]">
    {title}
  </h1>

  <p className="!font-normal text-white/80 text-[13px] leading-5 sm:text-[15px] sm:leading-6 md:text-[16px] md:leading-[29.25px] md:max-w-[747px] tracking-[0px] md:whitespace-nowrap">
    {subtitle}
  </p>
</div>
    </section>
  );
}
