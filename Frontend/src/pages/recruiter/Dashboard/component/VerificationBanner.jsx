import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const VerificationBanner = ({ progress = 70 }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#FFFFFF] border border-gray-100 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#FFEDD5] flex items-center justify-center shrink-0">
          <ShieldCheck className="text-[#F59E0B]" size={24} />
        </div>
        <div className="w-full flex-1 min-w-0">
          <h3 className="text-[#BD6A0D] font-bold text-[16px] xs:text-[17px] md:text-[20px] whitespace-nowrap">
            Verification Pending
          </h3>
          <p className="text-[#BD6A0D] text-[11px] xs:text-[12px] sm:text-[13px] md:text-[15px] whitespace-nowrap tracking-tight">
            Your enterprise profile is being reviewed.
          </p>

          {/* Mobile Progress Bar */}
          <div className="flex md:hidden flex-col gap-1 w-full mt-3">
            <div className="flex justify-between items-center">
              <span className="text-[#BD6A0D] text-[10px] font-bold tracking-wider uppercase">
                Progress
              </span>
              <span className="text-[#BD6A0D] text-[10px] font-bold">
                {progress}%
              </span>
            </div>
            <div className="w-full bg-[#FEE2B5] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#F59E0B] h-full rounded-full transition-all duration-500 ease-in-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-12 sm:gap-24 lg:gap-36 w-full md:w-auto mt-2 md:mt-0">
        {/* Desktop Progress Bar */}
        <div className="hidden md:flex flex-col gap-1 w-28 md:w-36">
          <span className="text-[#BD6A0D] text-[11px] font-bold tracking-wider uppercase">
            Progress
          </span>
          <div className="w-full bg-[#FEE2B5] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#F59E0B] h-full rounded-full transition-all duration-500 ease-in-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/recruiter/profile")}
          className="bg-[#F48C17] hover:bg-[#D97706] cursor-pointer text-white px-5 py-2.5 rounded-lg font-medium text-[14px] transition-colors whitespace-nowrap w-full md:w-auto"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default React.memo(VerificationBanner);
