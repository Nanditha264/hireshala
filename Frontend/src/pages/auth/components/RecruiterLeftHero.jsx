import React from "react";
import HireShalaLogo from "../../../assets/icons/logo.webp";
import ShieldIcon from "../../../assets/icons/shieldIcon.svg";
import RocketIcon from "../../../assets/icons/rocketIcon.svg";
import ContainerIcon from "../../../assets/icons/containerIcon.svg";
import RecruiterLeftPanel from "../../../assets/icons/recruiter_left.svg";
import RecruiterMobileLeftPanel from "../../../assets/icons/recruiter_mobile.svg";

export const recruiterFeatures = [
  {
    icon: ShieldIcon,
    label: "Verified Candidate Profiles",
  },
  {
    icon: RocketIcon,
    label: "Rapid Campus Hiring",
  },
  {
    icon: ContainerIcon,
    label: "Insightful Analytics",
  },
];

export default function RecruiterLeftHero({ variant = "image" }) {
  if (variant === "gradient") {
    return (
      <>
        <div className="flex flex-col relative w-full overflow-hidden text-white bg-gradient-to-br from-[#0A56D8] via-[#004AC6] to-[#003AA3] px-6 pt-8 pb-14 lg:hidden">
          <div className="absolute -top-24 -left-24 w-[20rem] h-[20rem] rounded-full border-[1.5rem] border-white/10 pointer-events-none" />
          <div className="flex flex-col items-center justify-center text-center">
            <img src={HireShalaLogo} alt="HireShala" className="w-56 object-contain" />
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <span className="w-3 h-[1px] bg-[#4DA7FB] opacity-80"></span>
              <p className="text-[9px] font-bold uppercase text-white tracking-[0.2em]">
                RECRUIT. CONNECT. GROW.
              </p>
              <span className="w-3 h-[1px] bg-[#4DA7FB] opacity-80"></span>
            </div>
          </div>

          <h1 className="mt-5 text-xl font-bold text-center leading-snug text-white">
            Hire the next generation of talent.
          </h1>

          <div className="mt-5 flex flex-col gap-2.5 max-w-[340px] mx-auto">
            {recruiterFeatures.map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-3 text-xs font-semibold text-white/95">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm">
                  <img src={icon} alt="" className="h-4 w-4 object-contain" />
                </div>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex relative w-1/2 min-w-0 overflow-hidden bg-gradient-to-br from-[#0A56D8] via-[#004AC6] to-[#003AA3]">
          <div className="absolute -top-24 -left-24 w-[30.25rem] h-[30.25rem] rounded-full border-[2.625rem] border-white/10" />
          <div className="absolute bottom-[2.1875rem] -right-[5.625rem] w-[22.75rem] h-[22.75rem] rounded-full border-[1.995rem] border-white/10" />

          <div className="relative z-10 flex flex-col justify-center h-full px-8 lg:px-10 xl:px-14 2xl:px-16 py-8">
            <div className="absolute top-20 left-8 flex flex-col items-center">
              <img
                src={HireShalaLogo}
                alt="HireShala"
                className="w-72 object-contain"
              />
              <div className="flex items-center justify-center gap-1 mt-1">
                <span className="w-4 h-[1px] bg-[#4DA7FB] opacity-80"></span>
                <p className="text-[0.49rem] font-semibold uppercase text-white tracking-[0.25rem] leading-none whitespace-nowrap">
                  RECRUIT.CONNECT.GROW.
                </p>
                <span className="w-4 h-[1px] bg-[#4DA7FB] opacity-80"></span>
              </div>
            </div>

            <h1 className="text-white text-xl xl:text-3xl font-medium leading-snug max-w-[50rem]">
              Hire the next generation of talent.
            </h1>

            <p className="mt-5 text-white/80 text-[15px] xl:text-[16px] leading-relaxed max-w-[38rem]">
              Post jobs, manage applications, and connect with qualified candidates all from one platform.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              {recruiterFeatures.map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                    <img src={icon} alt={label} className="w-5 h-5 object-contain" />
                  </div>
                  <span className="text-white text-sm xl:text-[15px] font-medium">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex relative w-full lg:hidden bg-[#004AC6]">
        <img src={RecruiterMobileLeftPanel} alt="HireShala Mobile Background" className="w-full h-auto object-cover" />
      </div>

      <div className="hidden lg:flex relative w-1/2 min-w-0 bg-white items-center justify-center overflow-hidden">
        <img src={RecruiterLeftPanel} alt="Recruiter Background" className="w-full h-full object-cover" />
      </div>
    </>
  );
}
