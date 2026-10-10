import React from "react";
import { ArrowRight } from "lucide-react";

export default function ProgramInvestment({ onEnroll, onAsk }) {
  const steps = [
    {
      num: "1",
      title: "Pay ₹1,000 to register",
      desc: "This starts your registration process under the published terms.",
    },
    {
      num: "2",
      title: "₹1,19,000 remaining",
      desc: "The ₹1,000 registration fee is deducted from the ₹1,20,000 total program fee.",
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
      <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200/70 p-6 sm:p-8 lg:p-9 shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Column: Heading and 3 numbered items */}
          <div className="lg:col-span-7 flex flex-col justify-start">
            <span className="font-hanken text-[#0052CC] font-bold text-[11px] tracking-wider uppercase block">
              TRANSPARENT PRICING
            </span>
            <h2 className="font-hanken font-semibold text-xl sm:text-2xl text-slate-900 tracking-tight mt-1 leading-snug">
              Understand your payment before you register.
            </h2>
            <p className="font-hanken mt-1 text-xs sm:text-sm text-slate-500 font-normal">
              The registration fee is part of the total program fee, not an extra charge.
            </p>

            <div className="mt-6 sm:mt-7 space-y-5">
              {steps.map((s) => (
                <div key={s.num} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0052CC] font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {s.num}
                  </span>
                  <div>
                    <h3 className="font-hanken font-semibold text-xs sm:text-sm text-slate-900 leading-snug">
                      {s.title}
                    </h3>
                    <p className="font-hanken mt-0.5 text-xs text-slate-500 leading-relaxed font-normal">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Your Fee Summary Box */}
          <div className="lg:col-span-5 w-full bg-[#F8FAFC]/70 border border-slate-200/70 rounded-xl sm:rounded-2xl p-5 sm:p-6">
            <h3 className="font-hanken font-semibold text-sm sm:text-base text-slate-900">
              Your Fee Summary
            </h3>

            <div className="mt-4 space-y-2.5 font-hanken text-xs sm:text-[13px] text-slate-600 font-normal">
              <div className="flex items-center justify-between">
                <span>Total program fee</span>
                <span className="font-semibold text-slate-900">₹1,20,000</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Pay at registration</span>
                <span className="font-semibold text-slate-900">₹1,000</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Registration fee adjustment</span>
                <span className="font-semibold text-slate-900">− ₹1,000</span>
              </div>
            </div>

            <div className="border-t border-slate-200/80 my-4" />

            <div className="flex items-center justify-between font-hanken">
              <span className="font-semibold text-xs sm:text-sm text-slate-900">
                Remaining fee
              </span>
              <span className="font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">
                ₹1,19,000
              </span>
            </div>

            {/* Refund Commitment Note */}
            <div className="mt-4 rounded-lg bg-white border border-slate-200/60 p-3 font-hanken text-[11px] text-slate-500 leading-relaxed font-normal">
              <strong className="font-semibold text-slate-800">Refund commitment:</strong> If deployment is not completed within 60 days, the applicable refund will be processed under the written program policy.
            </div>

            {/* Actions */}
            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={onEnroll}
                className="w-full h-10 sm:h-11 inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-semibold text-xs sm:text-sm px-5 rounded-xl shadow-xs transition-all cursor-pointer font-hanken"
              >
                <span>Register for ₹1,000</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={onAsk}
                className="w-full h-10 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 active:scale-[0.99] text-slate-700 font-medium text-xs sm:text-sm px-5 rounded-xl border border-slate-200/80 transition-all cursor-pointer font-hanken"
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
