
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

const ManagedHiring = () => {
  // =========================
  // Dynamic Data
  // =========================

  const hiringSteps = [
    {
      title: "Apply",
      icon: FileCheck2,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      title: "Interview",
      icon: Users,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      title: "Get Updates",
      subtitle: "(Selected / Rejected)",
      icon: BadgeCheck,
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
    },
    {
      title: "Join",
      icon: Handshake,
      iconBg: "bg-sky-100",
      iconColor: "text-blue-600",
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
      lineColor: "bg-emerald-400",
    },
    {
      title: "Selected",
      description: "Congratulations!",
      icon: UserRound,
      color: "text-blue-500",
      lineColor: "bg-blue-400",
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
    <section className="relative  overflow-hidden bg-gradient-to-b from-[#0046BD] to-[#012C7A] px-5 py-8 font-sans sm:px-8 lg:px-12 lg:py-10">
      {/* =========================
          Background Decorations
      ========================= */}

      <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-blue-400/20 blur-2xl" />

      <div className="pointer-events-none absolute right-[15%] top-0 h-28 w-28 rounded-full bg-blue-400/20 blur-xl" />

      <div className="pointer-events-none absolute -bottom-24 left-[45%] h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.85fr]">
          {/* =========================
              LEFT CONTENT
          ========================= */}

          <div className="text-white">
            {/* Badge */}
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/80 px-5 py-2.5 shadow-lg backdrop-blur">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                  <Users className="h-5 w-5 text-blue-600" />
                </span>

                <span className="text-sm font-bold sm:text-base">
                  Managed Hiring
                </span>
              </div>

              <div className="rounded-full bg-yellow-300 px-6 py-2.5 text-xl font-extrabold text-[#17459C] shadow-lg">
                ₹200
              </div>
            </div>

            {/* Heading */}
            <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl ">
              HireShala-managed hiring with{" "}
              <span className="text-cyan-200">client companies.</span>
            </h1>

            {/* Description */}
            <p className="mt-3 max-w-3xl text-base font-semibold leading-7 text-blue-50 sm:text-xl">
              End-to-end hiring support from application to joining.
            </p>

            {/* =========================
                Support Features
            ========================= */}

            <div className="mt-5 flex flex-wrap items-center rounded-2xl border border-white/20 bg-blue-700/30 px-4 py-3 backdrop-blur-md">
              {supportFeatures.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <React.Fragment key={feature.text}>
                    <div className="flex items-center gap-2 py-1 text-xs font-semibold text-white sm:text-sm">
                      <Icon className="h-6 w-6 shrink-0 fill-white/10" />
                      <span>{feature.text}</span>
                    </div>

                    {index !== supportFeatures.length - 1 && (
                      <span className="mx-4 hidden h-6 w-px bg-white/40 sm:block" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* =========================
                Hiring Steps
            ========================= */}

            <div className="mt-6 flex items-start justify-between gap-2 sm:gap-4">
              {hiringSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <React.Fragment key={step.title}>
                    <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${step.iconBg} shadow-lg sm:h-10 sm:w-10`}
                      >
                        <Icon
                          className={`h-8 w-8 ${step.iconColor} sm:h-6 sm:w-6`}
                        />
                      </div>

                      <h3 className="mt-2 text-sm font-bold text-white sm:text-base">
                        {step.title}
                      </h3>

                      {step.subtitle && (
                        <p className="text-[10px] text-blue-100 sm:text-xs">
                          {step.subtitle}
                        </p>
                      )}
                    </div>

                    {index !== hiringSteps.length - 1 && (
                      <div className="mt-7 flex shrink-0 items-center">
                        <ArrowRight className="h-6 w-6 text-cyan-200 sm:h-8 sm:w-8" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* =========================
              RIGHT VISUAL
          ========================= */}

          <div className="relative hidden min-h-[400px] lg:block">
            {/* Person Illustration */}
            <div className="absolute right-[18%] top-0 z-10">
              <div className="relative flex h-[330px] w-[250px] items-end justify-center">
                {/* Head */}
                <div className="absolute left-[72px] top-5 h-[92px] w-[92px] rounded-[45%] bg-[#ffd1ad] shadow-lg">
                  {/* Hair */}
                  <div className="absolute -top-5 left-1 h-12 w-12 rounded-t-[50%] rounded-br-[50%] bg-[#101828]" />

                  {/* Face */}
                  <div className="absolute left-6 top-9 flex gap-7">
                    <span className="h-2 w-2 rounded-full bg-slate-800" />
                    <span className="h-2 w-2 rounded-full bg-slate-800" />
                  </div>

                  {/* Smile */}
                  <div className="absolute bottom-5 left-9 h-3 w-8 rounded-b-full border-b-2 border-slate-700" />
                </div>

                {/* Body */}
                <div className="absolute bottom-0 left-[35px] h-48 w-44 rounded-t-[70px] bg-blue-700">
                  <div className="absolute left-8 top-10 h-32 w-28 rounded-xl bg-blue-900/60" />
                </div>

                {/* White Shirt */}
                <div className="absolute bottom-0 left-[80px] h-48 w-28 rounded-t-[45px] bg-white" />

                {/* Arm */}
                <div className="absolute right-0 top-32 h-20 w-20 rotate-[-25deg] rounded-full bg-[#ffd1ad]" />

                {/* Hand */}
                <div className="absolute right-[-12px] top-[115px] h-12 w-12 rounded-full bg-[#ffd1ad]" />

                {/* Laptop / File */}
                <div className="absolute bottom-2 left-12 z-20 h-32 w-24 rotate-[-8deg] rounded-lg bg-blue-500 shadow-xl">
                  <div className="absolute left-5 top-5 h-20 w-14 rounded bg-blue-200/30" />
                </div>
              </div>
            </div>

            {/* =========================
                Status Card
            ========================= */}

            <div className="absolute right-0 top-6 z-20 w-[270px] rounded-2xl bg-white p-5 shadow-2xl">
              {hiringStatus.map((status, index) => {
                const Icon = status.icon;

                return (
                  <div key={status.title} className="relative flex gap-4">
                    {/* Timeline */}
                    <div className="relative flex flex-col items-center">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 ${status.color}`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>

                      {index !== hiringStatus.length - 1 && (
                        <div
                          className={`h-9 w-1 ${
                            status.lineColor || "bg-slate-200"
                          }`}
                        />
                      )}
                    </div>

                    {/* Text */}
                    <div className="pt-1">
                      <h4 className="text-sm font-bold text-[#123B83]">
                        {status.title}
                      </h4>

                      <p className="text-xs text-slate-500">
                        {status.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* =========================
                Support Card
            ========================= */}

            <div className="absolute right-0 top-[285px] z-20 flex w-[270px] items-center gap-4 rounded-2xl border border-blue-400/30 bg-blue-600/80 px-5 py-4 shadow-xl backdrop-blur">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white">
                <BadgeCheck className="h-8 w-8 text-blue-600" />
              </div>

              <div className="text-white">
                <p className="text-2xl font-extrabold leading-none">100%</p>

                <p className="mt-1 text-sm font-medium">
                  Interview Support
                </p>
              </div>
            </div>

            {/* =========================
                Company Card
            ========================= */}

            <div className="absolute bottom-0 left-[5%] z-20 flex w-[300px] items-center gap-4 rounded-2xl bg-white px-5 py-4 shadow-2xl">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center">
                <div className="relative h-12 w-12">
                  <div className="absolute left-1 top-0 h-12 w-6 rotate-[30deg] rounded-l-full bg-blue-500" />
                  <div className="absolute right-1 top-0 h-12 w-6 rotate-[-30deg] rounded-r-full bg-cyan-400" />
                </div>
              </div>

              <div>
                <p className="text-xl font-extrabold text-blue-600">
                  HireShala
                </p>

                <p className="text-sm font-semibold text-blue-600">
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

