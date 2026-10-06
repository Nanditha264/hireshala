import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Clock, ArrowRight } from "lucide-react";

const VerificationBanner = ({ progress = 70 }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-amber-50/50 border border-amber-200/70 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs">
      {/* Left: Icon + Text Content */}
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200/80">
          <ShieldCheck size={20} strokeWidth={2} />
        </div>

        <div className="flex flex-col min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <h3 className="text-amber-900 font-semibold text-sm sm:text-base tracking-tight">
              Enterprise Verification Pending
            </h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
              <Clock size={11} />
              Reviewing: ~24 hrs
            </span>
          </div>

          <p className="text-amber-700/90 text-xs sm:text-[13px] mt-0.5">
            Your enterprise profile is being verified by our compliance team. Full features will unlock upon approval.
          </p>

          {/* Mobile Progress Bar */}
          <div className="flex md:hidden flex-col gap-1 w-full mt-2">
            <div className="flex justify-between items-center text-[10px] font-semibold text-amber-800">
              <span className="uppercase tracking-wider">Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-amber-200/50 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-amber-600 h-full rounded-full transition-all duration-500 ease-in-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Desktop Progress & Action Button */}
      <div className="flex items-center gap-4 sm:gap-6 w-full md:w-auto shrink-0 justify-between md:justify-end pt-2 md:pt-0 border-t md:border-t-0 border-amber-100">
        {/* Desktop Progress Bar */}
        <div className="hidden md:flex flex-col gap-1 w-28 lg:w-32">
          <div className="flex justify-between items-center text-[11px] font-semibold text-amber-800">
            <span className="uppercase tracking-wider text-[10px]">Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-amber-200/50 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-amber-600 h-full rounded-full transition-all duration-500 ease-in-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* View Details Button */}
        <button
          type="button"
          onClick={() => navigate("/recruiter/profile")}
          className="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap w-full md:w-auto shadow-xs"
        >
          <span>View Details</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};

export default React.memo(VerificationBanner);