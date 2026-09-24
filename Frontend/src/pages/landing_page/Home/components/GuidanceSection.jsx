import React, { memo, useState } from "react";
import { Link } from "react-router-dom";

import bulbIcon from "../../../../assets/icons/bulb.svg";
import docIcon from "../../../../assets/icons/doc.svg";
import circleIcon from "../../../../assets/icons/circle.svg";
import rocketIcon from "../../../../assets/icons/rocketblue.svg";
import handshakeIcon from "../../../../assets/icons/handshake.svg";

const GuidanceSection = () => {
  const [isBookHovered, setIsBookHovered] = useState(false);

  const features = [
    {
      icon: bulbIcon,
      titleMobile: (
        <>
          Career
          <br />
          Guidance
        </>
      ),
      titleDesktop: "Career Guidance",
      subtext: (
        <>
          Personalized advice to
          <br />
          choose careers aligned
          <br />
          with your goals.
        </>
      ),
    },
    {
      icon: docIcon,
      titleMobile: (
        <>
          Resume
          <br />
          Support
        </>
      ),
      titleDesktop: "Resume Support",
      subtext: (
        <>
          Build a resume that
          <br />
          highlights your
          <br />
          achievements.
        </>
      ),
    },
    {
      icon: circleIcon,
      titleMobile: (
        <>
          Internship &<br />
          Job Tips
        </>
      ),
      titleDesktop: (
        <>
          Internship & Job
          <br />
          Tips
        </>
      ),
      subtext: (
        <>
          From the right job sites to
          <br />
          highlighting your skills.
        </>
      ),
    },
    {
      icon: rocketIcon,
      titleMobile: (
        <>
          Interview
          <br />
          Preparation Tips
        </>
      ),
      titleDesktop: (
        <>
          Interview
          <br />
          Preparation Tips
        </>
      ),
      subtext: (
        <>
          Practice with mock
          <br />
          sessions and real expert
          <br />
          feedback.
        </>
      ),
    },
  ];

  const guidanceFeatures = [
    "Expert Mentors",
    "Personalized Guidance",
    "Actionable Roadmap",
    "Career Growth Support",
  ];

  return (
    <section
      id="guidance-and-support"
      className="w-full bg-[#EFF6FE] lg:bg-[#EEF6FF] py-8 lg:py-16 font-inter overflow-hidden scroll-mt-10 lg:scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-12 lg:gap-12">

          {/* Left Column */}
          <div className="space-y-4 lg:space-y-6 lg:col-span-7 text-left">

            {/* Heading & Subtitle */}
            <div>
              <p className="mb-[clamp(0.375rem,0.8vw,0.75rem)] ml-1  font-inter text-[clamp(0.9375rem,1.8vw,1.25rem)] font-bold uppercase leading-normal tracking-[0.06em] text-[#1D4ED8]">
                GUIDANCE & SUPPORT
              </p>

              <h2 className="mb-3 lg:mb-5 font-inter text-[25px] lg:text-[40px] font-bold lg:font-semibold leading-[37.5px] lg:leading-[45px] tracking-normal text-[#0F172A]">
                Struggling to find the <br />
                right{" "}
                <span className="font-inter font-bold lg:font-semibold text-[#005FF9]">
                  internship
                </span>{" "}
                or{" "}
                <span className="font-inter font-bold lg:font-semibold text-[#005FF9]">
                  job
                </span>
                ?
              </h2>

              <p className="max-w-2xl font-inter text-[13.5px] sm:text-[15px] lg:text-[16.5px] font-normal leading-[1.6] lg:leading-relaxed text-[#64748B] lg:max-w-3xl text-left">
                Don't worry - we're here to help. Our team supports students
                and freshers with career guidance, internship selection, resume tips, and job
                search advice.
              </p>
            </div>

            {/* Feature Cards - 4 Columns */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 lg:gap-4 pt-1 lg:pt-2 w-full">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center lg:items-start min-w-0 w-full cursor-pointer group">
                  {/* Icon Box */}
                  <div className="w-full h-[72px] sm:h-[84px] lg:h-full lg:min-h-[145px] rounded-[16px] lg:rounded-[18px] border border-[#BFDBFE]/60 bg-[#DBEAFE80] lg:bg-[#DCEBFE] p-2 lg:p-3.5 flex items-center justify-center lg:justify-start lg:flex-col lg:items-start lg:gap-2.5 transition-all duration-300 group-hover:border-2 group-hover:border-[#0049C5] group-hover:bg-[#DCEBFE] group-hover:-translate-y-1 group-hover:shadow-[0_6px_16px_rgba(0,73,197,0.18)]">
                    <div className="flex shrink-0 items-center justify-center lg:h-9 lg:w-9 lg:rounded-full lg:bg-[#C6DCFF]/60 group-hover:lg:bg-[#C6DCFF] transition-colors duration-300">
                      <img
                        src={feature.icon}
                        alt="Icon"
                        className="h-8 w-8 sm:h-9 sm:w-9 lg:h-5 lg:w-5 object-contain"
                      />
                    </div>

                    {/* Desktop Text Group (Inside Box on Desktop) */}
                    <div className="hidden lg:flex flex-col gap-1.5 w-full min-w-0 text-left">
                      <h3 className="font-inter text-[14px] font-bold leading-snug text-[#0F172A]">
                        {feature.titleDesktop}
                      </h3>
                      <p className="font-inter text-[12px] font-semibold leading-[13.5px] tracking-normal text-[#64748B]">
                        {feature.subtext}
                      </p>
                    </div>
                  </div>

                  {/* Mobile Title (Outside Box on Mobile) */}
                  <div className="block lg:hidden mt-1 text-center w-full min-w-0">
                    <h3 className="font-inter text-[11px] sm:text-[12.5px] font-semibold leading-[1.25] text-[#334155] group-hover:text-[#0049C5] transition-colors duration-200">
                      {feature.titleMobile}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* Support Banner */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 lg:gap-4 pt-1.5 sm:pt-3 lg:pt-4 w-full lg:flex lg:justify-center">
              <div className="col-start-2 col-span-2 group inline-flex w-full min-h-[46px] cursor-pointer flex-row items-center justify-center lg:justify-start gap-2 sm:gap-2.5 lg:gap-4 rounded-[16px] lg:rounded-[18px] border border-[#BFDBFE] bg-[#DBEAFE80] lg:bg-[#DCEBFE] px-3 py-3.5 sm:py-4 lg:px-6 lg:py-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005FF9] hover:shadow-md lg:w-auto lg:max-w-none">
                <div className="flex shrink-0 items-center justify-center lg:h-10 lg:w-10 lg:rounded-full lg:bg-[#C6DCFF]/70 transition-transform duration-300 group-hover:scale-110">
                  <img
                    src={handshakeIcon}
                    alt="Support"
                    className="h-5 w-5 sm:h-5.5 sm:w-5.5 lg:h-5 lg:w-5 object-contain"
                  />
                </div>

                {/* Mobile Text: only Connect with us */}
                <div className="block lg:hidden text-left">
                  <p className="font-inter text-[12px] sm:text-[13px] font-bold text-[#334155] whitespace-nowrap leading-tight">
                    Connect with us
                  </p>
                </div>

                {/* Desktop Text */}
                <div className="hidden lg:flex flex-col gap-0.5 sm:gap-1 text-left min-w-0">
                  <p className="font-inter text-[12px] sm:text-[13.5px] lg:text-[14.5px] font-bold sm:font-semibold leading-snug sm:leading-normal text-[#0F172A]">
                    If you're struggling to start your career, connect with us.
                  </p>

                  <p className="font-inter text-[12px] sm:text-[13.5px] lg:text-[14.5px] font-bold sm:font-semibold leading-snug sm:leading-normal text-[#005FF9]">
                    We're happy to support you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Pricing Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end w-full mt-0 lg:mt-0">
            <div className="w-full max-w-[380px] sm:max-w-[420px] lg:w-[434px] lg:h-[509px] rounded-[24px] lg:rounded-[32px] border-2 border-[#BFDBFE]/70 bg-white px-5 py-6 sm:px-7 lg:px-8 lg:py-11 shadow-[0_16px_40px_rgba(0,95,249,0.12)] transition-all duration-300 hover:shadow-[0_4px_7px_0px_#005FF9CC] flex flex-col items-stretch box-border">

              {/* Pricing Content Block */}
              <div className="flex flex-col items-start w-full pl-4 sm:pl-8 lg:pl-0 lg:w-fit lg:mx-auto mb-3 lg:mb-8">

                {/* Header Tag / Pill */}
                <div className="mb-4 lg:mb-4 flex w-full justify-center lg:justify-start">
                  <span className="rounded-full bg-[#EAF2FE] lg:bg-transparent px-3.5 py-1 sm:px-4 sm:py-1.5 lg:p-0 font-inter text-[10.5px] sm:text-[12px] lg:text-[16px] font-semibold lg:font-bold uppercase tracking-wider text-[#005FF9] lg:text-[#1D4ED8] lg:relative lg:-top-1">
                    1:1 CAREER GUIDANCE
                  </span>
                </div>

                {/* Price */}
                <div className="mb-4 lg:mb-8 flex items-baseline gap-2 lg:gap-2.5 text-left w-full pl-1 lg:pl-0">
                  {/* Mobile Hanken Grotesk 24px */}
                  <span
                    style={{ fontFamily: "'Hanken Grotesk', sans-serif", letterSpacing: "-2.24px" }}
                    className="block lg:hidden whitespace-nowrap text-[24px] font-bold leading-none text-[#0F172A]"
                  >
                    ₹199
                  </span>
                  {/* Desktop Inter 54px */}
                  <span className="hidden lg:block whitespace-nowrap font-inter text-[54px] font-bold leading-none text-[#0F172A]">
                    ₹199
                  </span>

                  <span className="whitespace-nowrap font-inter text-[15px] lg:text-[16px] font-normal lg:font-medium text-[#64748B]">
                    / session
                  </span>
                </div>

                {/* Checklist */}
                <ul className="space-y-3.5 lg:space-y-[1.75rem] text-left w-full pl-1 lg:pl-0">
                  {guidanceFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center gap-[0.75rem]">
                      <div className="flex h-5 w-5 lg:h-5.5 lg:w-5.5 shrink-0 items-center justify-center rounded-full bg-[#0049C5] lg:bg-transparent border-[1.95px] lg:border-2 border-[#0049C5] text-white lg:text-[#005FF9]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3 w-3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>

                      <span className="whitespace-nowrap font-inter text-[13px] lg:text-[1.038rem] font-medium lg:font-semibold leading-[25.6px] lg:leading-[0.916rem] tracking-normal lg:tracking-[0.0306rem] text-[#1E293B] lg:text-[#0F172A]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Book Your Session Button */}
              <div className="mt-2 lg:mt-5 w-full">
                <Link
                  to="/candidate-signup"
                  onMouseEnter={() => setIsBookHovered(true)}
                  onMouseLeave={() => setIsBookHovered(false)}
                  style={{
                    background: isBookHovered
                      ? "linear-gradient(0deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)), linear-gradient(0deg, #0049C5, #0049C5)"
                      : "linear-gradient(180deg, #003996 0%, #005DF6 100%)",
                  }}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 px-6 lg:px-7 py-3.5 font-inter text-[15px] lg:text-[16px] font-medium lg:font-semibold text-white shadow-md transition-all duration-200 hover:scale-[1.02] hover:border-white hover:bg-[#013895] hover:text-white hover:shadow-[0px_3px_6px_0px_#2664EB] active:scale-[0.98] lg:ml-7 lg:w-[300px]"
                >
                  <span className="whitespace-nowrap">Book Your Session</span>

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-[20px] w-[20px] lg:h-[22px] lg:w-[22px] shrink-0 stroke-[2]"
                  >
                    <path
                      d="M5 12h14M12 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default memo(GuidanceSection);