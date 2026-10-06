import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Clock, ArrowRight } from "lucide-react";

const VerificationBanner = ({ progress = 70 }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-r from-amber-50/80 via-orange-50/30 to-white border border-amber-200/80 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs relative overflow-hidden">
      {/* Decorative Accent */}
      <div className="absolute right-0 top-0 bottom-0 w-36 bg-gradient-to-l from-amber-100/30 to-transparent pointer-events-none" />

      {/* Left: Icon + Text Content */}
      <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-100 text-[#D97706] flex items-center justify-center shrink-0 border border-amber-200 shadow-2xs">
          <ShieldCheck size={22} className="sm:size-6" strokeWidth={2.2} />
        </div>

        <div className="flex flex-col min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <h3 className="text-[#9A3412] font-bold text-sm xs:text-base sm:text-[17px] tracking-tight">
              Enterprise Verification Pending
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-100/90 text-[#9A3412] border border-amber-200/90 shrink-0">
              <Clock size={11} />
              Reviewing: ~24 hrs
            </span>
          </div>

          <p className="text-[#B45309] text-xs sm:text-[13px] mt-1 sm:mt-0.5">
            Your enterprise profile is being verified by our compliance team. Full features will unlock upon approval.
          </p>

          {/* Mobile Progress Bar */}
          <div className="flex md:hidden flex-col gap-1 w-full mt-2.5">
            <div className="flex justify-between items-center text-[10px] font-bold text-[#9A3412]">
              <span className="uppercase tracking-wider">Verification Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-amber-200/60 h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#D97706] h-full rounded-full transition-all duration-500 ease-in-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Desktop Progress & Action Button */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-7 w-full md:w-auto shrink-0 justify-between md:justify-end pt-2 md:pt-0 border-t md:border-t-0 border-amber-100">
        {/* Desktop Progress Bar */}
        <div className="hidden md:flex flex-col gap-1.5 w-32 lg:w-36">
          <div className="flex justify-between items-center text-[11px] font-bold text-[#9A3412]">
            <span className="uppercase tracking-wider text-[10px]">Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-amber-200/60 h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#D97706] h-full rounded-full transition-all duration-500 ease-in-out shadow-xs"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* View Details Button */}
        <button
          type="button"
          onClick={() => navigate("/recruiter/profile")}
          className="bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-2xs hover:shadow-sm cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap w-full md:w-auto active:scale-[0.98]"
        >
          <span>View Details</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default React.memo(VerificationBanner);
