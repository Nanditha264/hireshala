
import React from "react";
import {
  Users,
  BadgeCheck,
  FileCheck2,
  UserRound,
  Handshake,
  ArrowRight,
  CheckCircle2,
  Clock3,
} from "lucide-react";
// import image from "../../../assets/images/logo/managed.png"
import manImage from "../../../assets/images/managed.png"
const ManagedHiring = () => {
  const hiringSteps = [
    {
      title: "Apply",
      icon: FileCheck2,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Interview",
      icon: Users,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
    },
    {
      title: "Get Updates",
      subtitle: "(Selected / Rejected)",
      icon: BadgeCheck,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Join",
      icon: Handshake,
      iconBg: "bg-sky-50",
      iconColor: "text-sky-600",
    },
  ];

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

  const hiringStatus = [
    {
      title: "Interview Completed",
      description: "Great job!",
      icon: CheckCircle2,
      color: "text-emerald-500",
      lineColor: "bg-emerald-300",
    },
    {
      title: "Selected",
      description: "Congratulations!",
      icon: UserRound,
      color: "text-blue-500",
      lineColor: "bg-blue-300",
    },
    {
      title: "Rejected",
      description: "Better luck next time!",
      icon: Clock3,
      color: "text-slate-400",
      lineColor: null,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#003EAC] via-[#004CC4] to-[#012C7A] px-4 pt-6 pb-12 font-sans sm:px-8 sm:pt-8 sm:pb-16 lg:px-12 lg:pt-10 lg:pb-14">
      {/* Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-300/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-[35%] h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[25%] top-20 h-32 w-32 rounded-full bg-white/5 blur-2xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr] xl:grid-cols-[1.1fr_0.9fr] lg:gap-8 xl:gap-10 mb-2 sm:mb-6 lg:mb-10">
          {/* ================= LEFT ================= */}
          <div className="text-white">
            {/* Top Badge */}
            <div className="mb-4 sm:mb-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-3.5 sm:px-4 py-1.5 sm:py-2 shadow-lg backdrop-blur-md">
                <span className="flex px-1 py-1 items-center justify-center rounded-full bg-white">
                  <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-blue-600" />
                </span>

                <span className="text-xs sm:text-sm font-bold tracking-wide">
                  Managed Hiring
                </span>
              </div>

              <div className="flex py-1.5 sm:py-2 items-center rounded-full bg-[#FACC15] px-4 sm:px-6 text-xs sm:text-base font-extrabold text-[#173B86] shadow-lg">
                ₹200
              </div>
            </div>

            {/* Heading */}
            <div className="max-w-3xl">
              <p className="mb-1.5 sm:mb-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                HireShala Career Support
              </p>

              <h1 className="text-2xl font-extrabold leading-[1.2] tracking-tight sm:text-3xl lg:text-4xl">
                HireShala-managed hiring with{" "}
                <span className="text-cyan-200">
                  client companies.
                </span>
              </h1>

              <p className="mt-2.5 sm:mt-4 max-w-2xl text-xs sm:text-sm md:text-base font-medium leading-6 sm:leading-7 text-blue-50">
                End-to-end hiring support from application to joining.
              </p>
            </div>

            {/* Support Features */}
            <div className="mt-3 rounded-2xl border border-white/15 bg-white/[0.08] p-3 shadow-lg backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-y-3">
                {supportFeatures.map((feature, index) => {
                  const Icon = feature.icon;

                  return (
                    <React.Fragment key={feature.text}>
                      <div className="flex items-center gap-2 px-1 text-xs font-semibold text-white ">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                          <Icon className="h-4 w-4" />
                        </span>

                        <span>{feature.text}</span>
                      </div>

                      {index !== supportFeatures.length - 1 && (
                        <span className="mx-3 hidden h-7 w-px bg-white/20 sm:block" />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Hiring Journey */}
            <div className="mt-5">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-blue-200">
                Your Hiring Journey
              </p>

              <div className="flex items-start">
                {hiringSteps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <React.Fragment key={step.title}>
                      <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${step.iconBg} shadow-md`}
                        >
                          <Icon
                            className={`h-5 w-5 ${step.iconColor} `}
                          />
                        </div>

                        <h3 className="mt-2.5 text-xs font-bold text-white sm:text-sm">
                          {step.title}
                        </h3>

                        {step.subtitle && (
                          <p className="mt-0.5 text-[9px] text-blue-100 sm:text-[10px]">
                            {step.subtitle}
                          </p>
                        )}
                      </div>

                      {index !== hiringSteps.length - 1 && (
                        <div className="mt-5 flex shrink-0 items-center">
                          <ArrowRight className="h-5 w-5 text-cyan-200/80" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="relative hidden lg:block h-[430px] w-full max-w-[550px] ml-auto scale-85 md:scale-90 lg:scale-85 xl:scale-100 origin-top-right transition-transform duration-200">
  {/* Background Circles */}
  <div className="absolute left-[5%] top-[35px] h-[330px] w-[330px] rounded-full border border-white/15" />

  <div className="absolute left-[12%] top-[65px] h-[270px] w-[270px] rounded-full border border-white/10" />

  {/* Person */}
  <img
  src={manImage}
  alt="Managed Hiring"
  className="absolute left-0 xl:left-[2%] top-[55px] z-10 h-[330px] w-auto object-contain"
/>

  {/* Hiring Status Card */}
  <div className="absolute right-0 top-[10px] z-20 w-[240px] xl:w-[255px] rounded-2xl bg-white p-4 xl:p-5 shadow-2xl">
    <div className="mb-3 xl:mb-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
        Hiring Status
      </p>

      <h3 className="mt-0.5 xl:mt-1 text-base xl:text-lg font-extrabold text-[#123B83]">
        Application Progress
      </h3>
    </div>

    {hiringStatus.map((status, index) => {
      const Icon = status.icon;

      return (
        <div key={status.title} className="relative flex gap-2.5 xl:gap-3">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 xl:h-9 xl:w-9 shrink-0 items-center justify-center rounded-full bg-slate-50 ${
                status.color
              }`}
            >
              <Icon className="h-4 w-4 xl:h-5 xl:w-5" />
            </div>

            {index !== hiringStatus.length - 1 && (
              <div
                className={`h-4 w-0.5 ${
                  status.lineColor || "bg-slate-200"
                }`}
              />
            )}
          </div>

          <div className="pt-0.5 xl:pt-1">
            <h4 className="whitespace-nowrap text-xs font-bold text-[#123B83]">
              {status.title}
            </h4>

            <p className="mt-0.5 whitespace-nowrap text-[10px] xl:text-[11px] text-slate-500">
              {status.description}
            </p>
          </div>
        </div>
      );
    })}
  </div>

  {/* Interview Support */}
  <div className="absolute right-0 top-[275px] xl:top-[285px] z-20 flex w-[240px] xl:w-[255px] items-center gap-3 rounded-2xl bg-[#0754C7] px-3.5 xl:px-4 py-3 xl:py-3.5 shadow-xl">
    <div className="flex h-10 w-10 xl:h-11 xl:w-11 shrink-0 items-center justify-center rounded-xl bg-white">
      <BadgeCheck className="h-5 w-5 xl:h-6 xl:w-6 text-blue-600" />
    </div>

    <div className="text-white">
      <p className="text-lg xl:text-xl font-extrabold leading-none">
        100%
      </p>

      <p className="mt-1 whitespace-nowrap text-xs font-medium">
        Interview Support
      </p>
    </div>
  </div>

  {/* Company Card */}
  <div className="absolute bottom-0 left-0 z-20 flex w-[240px] xl:w-[260px] items-center gap-3 rounded-2xl bg-white px-3.5 xl:px-4 py-3 xl:py-3.5 shadow-2xl">
    <div className="flex h-10 w-10 xl:h-11 xl:w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
      <Handshake className="h-5 w-5 xl:h-6 xl:w-6 text-blue-600" />
    </div>

    <div>
      <p className="text-sm xl:text-base font-extrabold text-blue-600">
        HireShala
      </p>

      <p className="mt-0.5 text-[11px] xl:text-xs font-semibold text-slate-500">
        for Client Companies
      </p>
    </div>
  </div>
</div>
        </div>
      </div>
    </section>
  );
};

export default ManagedHiring;

