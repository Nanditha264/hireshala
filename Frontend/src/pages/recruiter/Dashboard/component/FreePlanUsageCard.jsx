import React from "react";
import { useNavigate } from "react-router-dom";

/**
 * FreePlanUsageCard component
 * Displays recruiter monthly free plan usage progress and paid post CTA.
 *
 * Props:
 *  - used: number (default: 3)
 *  - total: number (default: 5)
 *  - paidPrice: string (default: "₹999")
 *  - onPaidPostClick: () => void (optional)
 */
const FreePlanUsageCard = ({
  used = 3,
  total = 5,
  paidPrice = "₹999",
  onPaidPostClick,
}) => {
  const navigate = useNavigate();

  const handleAction = () => {
    if (onPaidPostClick) {
      onPaidPostClick();
    } else {
      navigate("/recruiter/post-job");
    }
  };

  const percentage = Math.min(100, Math.max(0, Math.round((used / total) * 100)));

  return (
    <div className="w-full bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-5 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-tight">
            Free Plan
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {used} of {total} free posts used this month
          </p>
        </div>

        <button
          type="button"
          onClick={handleAction}
          className="shrink-0 px-3 sm:px-4 py-1.5 rounded-lg bg-[#F1F5F9] hover:bg-[#E2E8F0] text-gray-800 font-semibold text-xs sm:text-sm border border-slate-200/80 transition-all cursor-pointer"
        >
          {paidPrice} Paid Post
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mt-3 sm:mt-4">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default FreePlanUsageCard;
