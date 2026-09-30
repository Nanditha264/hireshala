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
    <section className="relative overflow-hidden bg-gradient-to-br from-[#003EAC] via-[#004CC4] to-[#012C7A] px-6 py-12 font-sans sm:px-10 lg:px-14 lg:py-16">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-300/10 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 left-[35%] h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl md:mb-12">
        <div className="max-w-6xl">

          {/* =========================
          BADGES
      ========================= */}
          <div className="mb-7 flex items-center gap-4">
            {/* Managed Hiring */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 shadow-lg backdrop-blur-md">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
                <Users className="h-[17px] w-[17px] text-blue-100" />
              </span>

              <span className="text-[17px] font-semibold tracking-tight text-white">
                Managed Hiring
              </span>
            </div>

            {/* Price */}
            <div className="flex h-[52px] items-center rounded-full bg-[#FACC15] px-7 shadow-lg">
              <span className="text-[21px] font-extrabold tracking-tight text-[#173B86]">
                ₹200
              </span>
            </div>
          </div>

          {/* =========================
          HEADING
      ========================= */}
          <h1 className="max-w-6xl text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] lg:text-[48px]">
            HireShala-managed hiring with{" "}
            <span className="text-[#67E8F9]">
              client companies.
            </span>
          </h1>

          {/* =========================
          DESCRIPTION
      ========================= */}
          <p className="mt-5 text-[18px] font-medium leading-7 text-blue-50 sm:text-[20px]">
            Interview support from application to joining.
          </p>

          {/* =========================
          SUPPORT FEATURES
      ========================= */}
          <div className="mt-8 flex flex-wrap gap-3">
            {supportFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.text}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-5 py-3 shadow-md backdrop-blur-md transition-all duration-200 hover:bg-white/15"
                >
                  <Icon className="h-[18px] w-[18px] shrink-0 text-white" />

                  <span className="text-[15px] font-semibold text-white sm:text-[16px]">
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