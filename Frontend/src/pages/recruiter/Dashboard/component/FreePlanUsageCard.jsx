import { useNavigate, useLocation } from "react-router-dom";
import { getRecruiterBasePath } from "../../../../utils/helper/recruiterBasePath";
import { ArrowUpRight, Sparkles } from "lucide-react";

function getBadgeMeta(isQuotaDisabled, planType) {
  if (!isQuotaDisabled) {
    return { badgeText: "Active", badgeClass: "bg-emerald-50 text-emerald-700" };
  }
  const badgeText = planType === "Disabled" ? "Disabled" : "Paused";
  return { badgeText, badgeClass: "bg-rose-50 text-rose-700" };
}

function getRemainingLabel(total, remaining) {
  if (total <= 0) return "Unknown";
  return remaining > 0 ? `${remaining} remaining` : "Limit reached";
}

function QuotaUsageSubtitle({ isQuotaDisabled, disabledNote, total, used, remaining }) {
  if (isQuotaDisabled) {
    return (
      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
        <span className="font-medium text-rose-600">
          {disabledNote || "Free job posting is currently disabled for your account"}
        </span>
      </p>
    );
  }

  const usageText =
    total > 0
      ? `${used} of ${total} free posts used this month`
      : "Monthly quota unavailable";

  return (
    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5 flex-wrap">
      <span>{usageText}</span>
      <span className="text-slate-300">·</span>
      <span className={`font-medium ${remaining > 0 ? "text-emerald-600" : "text-rose-600"}`}>
        {getRemainingLabel(total, remaining)}
      </span>
    </p>
  );
}

/**
 * FreePlanUsageCard component
 * Clean, professional, and attractive usage card matching Hireshala portal theme.
 */
const FreePlanUsageCard = ({
  used = 0,
  total = 0,
  paidPrice = null,
  planType = "Default",
  isQuotaDisabled = false,
  disabledNote = "",
  onPaidPostClick,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const basePath = getRecruiterBasePath(location.pathname);

  const handleAction = () => {
    if (onPaidPostClick) {
      onPaidPostClick();
      return;
    }
    void navigate(`${basePath}/post-job`, { state: { plan: "starter" } });
  };

  const percentage = total > 0 ? Math.min(100, Math.max(0, Math.round((used / total) * 100))) : 0;
  const remaining = Math.max(0, total - used);
  const planTitle = planType === "Custom" ? "Custom Plan" : "Free Plan";
  const { badgeText, badgeClass } = getBadgeMeta(isQuotaDisabled, planType);

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs hover:shadow-xs transition-all duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">
              <Sparkles size={12} className="text-blue-600" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 leading-tight">
              {planTitle}
            </h3>
            <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${badgeClass}`}>
              {badgeText}
            </span>
          </div>
          <QuotaUsageSubtitle
            isQuotaDisabled={isQuotaDisabled}
            disabledNote={disabledNote}
            total={total}
            used={used}
            remaining={remaining}
          />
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
