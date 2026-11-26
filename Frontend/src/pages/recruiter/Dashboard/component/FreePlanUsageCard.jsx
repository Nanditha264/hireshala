import { useNavigate, useLocation } from "react-router-dom";
import { getRecruiterBasePath } from "../../../../utils/helper/recruiterBasePath";
import { ArrowUpRight, Sparkles } from "lucide-react";

/**
 * FreePlanUsageCard component
 * Clean, professional, and attractive usage card matching Hireshala portal theme.
 */
const FreePlanUsageCard = ({
  used = 0,
  total = 0,
  paidPrice = null,
  onPaidPostClick,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = getRecruiterBasePath(location.pathname);

  const handleAction = () => {
    if (onPaidPostClick) {
      onPaidPostClick();
    } else {
      void navigate(`${basePath}/post-job`, { state: { plan: "starter" } });
    }
  };

  const percentage = total > 0 ? Math.min(100, Math.max(0, Math.round((used / total) * 100))) : 0;
  const remaining = Math.max(0, total - used);

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-xs transition-all duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
              <Sparkles size={12} className="text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 leading-tight">
              Free Plan
            </h3>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
              Active
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
            <span>{total > 0 ? `${used} of ${total} free posts used this month` : "Monthly quota unavailable"}</span>
            <span className="text-slate-300">·</span>
            <span className={`font-medium ${remaining > 0 ? "text-emerald-600" : "text-rose-600"}`}>
              {total > 0 ? (remaining > 0 ? `${remaining} remaining` : "Limit reached") : "Unknown"}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleAction}
          className="self-start sm:self-auto inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 hover:text-blue-600 font-medium text-xs border border-slate-200 transition-all cursor-pointer"
        >
          <span>{paidPrice ? `${paidPrice} Paid Post` : "Paid Post"}</span>
          <ArrowUpRight size={13} className="text-blue-600" />
        </button>
      </div>

      {/* Progress Bar Container */}
      <div className="mt-3">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-1">
          <span>Monthly Usage</span>
          <span className="text-slate-700 font-semibold">{percentage}%</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default FreePlanUsageCard;
