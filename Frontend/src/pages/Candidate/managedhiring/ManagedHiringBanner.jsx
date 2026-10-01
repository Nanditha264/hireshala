import React from "react";
import {
  Users,
  BadgeCheck,
  FileCheck2,
  UserRound,
} from "lucide-react";

const ManagedHiring = () => {
  const supportFeatures = [
    {
      text: "100% Interview Support",
      icon: BadgeCheck,
    },
    {
      text: "Selection / Rejection Updates",
      icon: FileCheck2,
    },
    {
      text: "Joining Support",
      icon: UserRound,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#003EAC] via-[#004CC4] to-[#012C7A] px-6 py-5 font-sans sm:px-10 lg:px-14 lg:py-16">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-300/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 left-[35%] h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl md:mb-12">
        <div className="max-w-6xl">
          {/* Badges */}
          <div className="mb-4 flex items-center gap-3 sm:mb-7 sm:gap-4">
            {/* Managed Hiring */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 shadow-lg backdrop-blur-md sm:px-5 sm:py-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                <Users className="h-[17px] w-[17px] text-blue-100" />
              </span>

              <span className="text-[12px] font-semibold tracking-tight text-white sm:text-[17px]">
                Managed Hiring
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center rounded-full bg-[#FACC15] px-3 py-2 shadow-lg sm:h-[52px] sm:px-7">
              <span className="text-[12px] font-extrabold tracking-tight text-[#173B86] sm:text-[17px]">
                ₹200
              </span>
            </div>
          </div>

          {/* Heading */}
          <h1 className="max-w-6xl text-[18px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] lg:text-[48px]">
            HireShala-managed hiring with{" "}
            <span className="text-[#67E8F9]">client companies.</span>
          </h1>

          {/* Description */}
          <p className="mt-1 text-[12px] font-medium leading-7 text-blue-50 sm:mt-5 sm:text-[20px]">
            Interview support from application to joining.
          </p>

          {/* Support Features */}
          <div className="mb-5 mt-3 flex flex-wrap gap-3 sm:mt-8">
            {supportFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.text}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2 shadow-md backdrop-blur-md transition-all duration-200 hover:bg-white/15 sm:px-5 sm:py-3"
                >
                  <Icon className="h-[12px] w-[12px] shrink-0 text-white sm:h-[18px] sm:w-[18px]" />

                  <span className="text-[10px] font-semibold text-white sm:text-[16px]">
                    {feature.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManagedHiring;