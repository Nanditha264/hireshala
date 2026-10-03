import React from "react";
import { Check, IndianRupee } from "lucide-react";

export default function AssuranceBanner() {
  return (
    <div className="relative rounded-[24px] sm:rounded-3xl bg-gradient-to-r from-[#0052CC] via-[#085BDC] to-[#1268F3] p-6 sm:p-8 lg:p-10 text-white shadow-[0_14px_45px_rgba(0,82,204,0.22)] overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10">
        <h2 className="font-bold text-xl sm:text-2xl lg:text-[28px] text-white tracking-tight">
          Your 30-Day Internship Assurance
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-blue-50/90 leading-relaxed max-w-3xl font-normal">
          We provide a structured internship selection process designed to help enrolled
          candidates secure an internship opportunity within 30 days.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mt-6 sm:mt-7">
          {/* Guarantee 1 */}
          <div className="rounded-2xl bg-white/10 border border-white/20 p-5 sm:p-6 backdrop-blur-xs hover:bg-white/15 transition-all flex flex-col justify-start h-full">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 stroke-[2.8]" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                Selected Within 30 Days
              </h3>
            </div>
            <p className="mt-3 text-xs sm:text-[13px] text-blue-100/90 leading-relaxed font-normal">
              HireShala works with you and its partner companies throughout the internship selection process.
            </p>
          </div>

          {/* Guarantee 2 */}
          <div className="rounded-2xl bg-white/10 border border-white/20 p-5 sm:p-6 backdrop-blur-xs hover:bg-white/15 transition-all flex flex-col justify-start h-full">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0">
                <IndianRupee className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="font-bold text-sm sm:text-base text-white">
                100% Refund
              </h3>
            </div>
            <p className="mt-3 text-xs sm:text-[13px] text-blue-100/90 leading-relaxed font-normal">
              If you are not selected within 30 days, you are eligible for a 100% refund of the program service charge, subject to the applicable program terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
