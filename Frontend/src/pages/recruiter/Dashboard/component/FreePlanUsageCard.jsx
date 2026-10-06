import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

/**
 * FreePlanUsageCard component
 * Clean, professional, and attractive usage card matching HireShala portal theme.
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
  const remaining = Math.max(0, total - used);

  return (
    <div className="w-full bg-gradient-to-r from-white via-blue-50/20 to-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-blue-50 text-[#003996] flex items-center justify-center border border-blue-100/80 shadow-2xs">
              <Sparkles size={13} className="text-[#005DF6]" />
            </div>
            <h3 className="text-base font-bold text-slate-900 leading-tight">
              Free Plan
            </h3>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70">
              Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
            <span>{used} of {total} free posts used this month</span>
            <span className="text-slate-300">·</span>
            <span className={`font-semibold ${remaining > 0 ? "text-emerald-600" : "text-rose-600"}`}>
              {remaining > 0 ? `${remaining} remaining` : "Limit reached"}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleAction}
          className="self-start sm:self-auto inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-white hover:bg-blue-50 text-slate-800 hover:text-[#003996] font-semibold text-xs sm:text-sm border border-slate-200 hover:border-blue-200 shadow-2xs hover:shadow-xs transition-all cursor-pointer active:scale-[0.98]"
        >
          <span>{paidPrice} Paid Post</span>
          <ArrowUpRight size={14} className="text-[#005DF6]" />
        </button>
      </div>

      {/* Progress Bar Container */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-1.5">
          <span>Monthly Usage</span>
          <span className="text-slate-700 font-bold">{percentage}%</span>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#003996] to-[#005DF6] rounded-full transition-all duration-700 ease-out shadow-[0_0_8px_rgba(0,93,246,0.25)]"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default FreePlanUsageCard;
