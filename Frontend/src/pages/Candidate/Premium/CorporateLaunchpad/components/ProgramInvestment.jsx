import React from "react";
import { ArrowRight } from "lucide-react";

export default function ProgramInvestment({ onEnroll, onAsk, programData }) {
  const totalAmount = programData?.price ?? 120000;
  const registrationCharge = programData?.registrationCharge ?? 1000;
  const remainingFee = Math.max(0, totalAmount - registrationCharge);
  const deploymentCommitment = programData?.deploymentCommitment ?? 60;
  const isAvailable = programData ? programData.isActive !== false : true;

  const formattedTotal = `₹${Number(totalAmount).toLocaleString("en-IN")}`;
  const formattedReg = `₹${Number(registrationCharge).toLocaleString("en-IN")}`;
  const formattedRemaining = `₹${Number(remainingFee).toLocaleString("en-IN")}`;

  const steps = [
    {
      num: "1",
      title: `Pay ${formattedReg} to register`,
      desc: "This starts your registration process under the published terms.",
    },
    {
      num: "2",
      title: `${formattedRemaining} remaining`,
      desc: `The ${formattedReg} registration fee is deducted from the ${formattedTotal} total program fee.`,
    },
    {
      num: "3",
      title: "Review payment terms before proceeding",
      desc: "The timing of the remaining fee, refund process and eligibility must be provided in writing before payment.",
    },
  ];

  return (
    <div className="w-full">
      {/* Outer Single White Card wrapping the entire Transparent Pricing section */}
      <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 lg:p-9 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Heading and 3 numbered items */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <span className="text-[#0052CC] font-bold text-[11px] sm:text-xs tracking-wider uppercase block">
              TRANSPARENT PRICING
            </span>
            <h2 className="font-bold text-xl sm:text-2xl text-slate-900 tracking-tight mt-1 leading-snug">
              Understand your payment before you register.
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-400 font-normal">
              The registration fee is part of the total program fee, not an extra charge.
            </p>

            <div className="mt-6 sm:mt-7 space-y-5">
              {steps.map((s) => (
                <div key={s.num} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0052CC] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {s.num}
                  </span>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                      {s.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 leading-relaxed font-normal">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Your Fee Summary Box */}
          <div className="lg:col-span-5 w-full bg-[#F8FAFC] border border-slate-200/80 rounded-xl sm:rounded-2xl p-5 sm:p-6">
            <h3 className="font-bold text-sm sm:text-base text-slate-900">
              Your Fee Summary
            </h3>

            <div className="mt-4 space-y-2.5 text-xs sm:text-[13px] text-slate-600 font-normal">
              <div className="flex items-center justify-between">
                <span>Total program fee</span>
                <span className="font-bold text-slate-900">{formattedTotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Pay at registration</span>
                <span className="font-bold text-slate-900">{formattedReg}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Registration fee adjustment</span>
                <span className="font-bold text-emerald-700">− {formattedReg}</span>
              </div>
            </div>

            <div className="border-t border-slate-200/80 my-4" />

            <div className="flex items-center justify-between">
              <span className="font-bold text-xs sm:text-sm text-slate-900">
                Remaining fee
              </span>
              <span className="font-semibold text-xl sm:text-2xl text-slate-900 tracking-tight">
                {formattedRemaining}
              </span>
            </div>

            {/* Refund Commitment Note */}
            <div className="mt-4 rounded-lg bg-white border border-slate-200/60 p-3 text-[11px] text-slate-500 leading-relaxed font-normal">
              <strong className="font-bold text-slate-800">Refund commitment:</strong> If deployment is not completed within {deploymentCommitment} days, the applicable refund will be processed under the written program policy.
            </div>

            {/* Actions */}
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={onEnroll}
                className="w-full h-10 sm:h-11 inline-flex items-center justify-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] active:scale-[0.99] text-white font-bold text-xs sm:text-sm px-5 rounded-xl shadow-[0_4px_12px_rgba(0,82,204,0.2)] hover:shadow-[0_6px_16px_rgba(0,82,204,0.3)] transition-all cursor-pointer"
              >
                <span>{isAvailable ? `Register for ${formattedReg}` : "View Notice"}</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={onAsk}
                className="w-full h-10 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 active:scale-[0.99] text-slate-700 font-semibold text-xs sm:text-sm px-5 rounded-xl border border-slate-200/80 transition-all cursor-pointer"
              >
                <span>Ask About Fees</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
