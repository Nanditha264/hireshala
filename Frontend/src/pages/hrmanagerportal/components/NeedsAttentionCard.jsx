import { CheckCircle2 } from 'lucide-react';

export default function NeedsAttentionCard({
  needsAttentionList = [],
  hrData,
  onSetTarget,
}) {
  const list = hrData || needsAttentionList || [];
  const attentionList = list.filter((hr) => {
    const targetVal = hr.target || 0;
    const appsVal = hr.applications || 0;
    const pct = targetVal > 0 ? (appsVal / targetVal) * 100 : 0;
    return pct < 100;
  });

  return (
    <div
      id="needs-attention"
      className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4 scroll-mt-20"
    >
      <div>
        <h3 className="text-base font-bold text-slate-900">Needs Attention</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          HR team members who are currently below their period target.
        </p>
      </div>

      <div className="space-y-3">
        {attentionList.length === 0 ? (
          <div className="p-6 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-center gap-3 text-emerald-800 text-xs">
            <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
            <div>
              <p className="font-bold">All Targets On Track</p>
              <p className="text-[11px] text-emerald-600">
                All assigned HR recruiters are meeting or exceeding their assigned quotas.
              </p>
            </div>
          </div>
        ) : (
          attentionList.map((hr, idx) => {
            const targetVal = hr.target || 0;
            const appsVal = hr.applications || 0;
            const pct = targetVal > 0 ? Math.round((appsVal / targetVal) * 100) : 0;
            const remainingApps = Math.max(targetVal - appsVal, 0);

            return (
              <div key={hr.id || hr.hrId || idx} className="p-3 rounded-xl border border-slate-100 space-y-1.5 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900">{hr.name}</span>
                    <span className="text-[10px] text-slate-400 ml-1.5">
                      {hr.hrId} · {appsVal} of {targetVal} applications
                    </span>
                  </div>
                  <span
                    className={`font-bold text-xs ${
                      pct < 80 ? 'text-rose-500' : 'text-amber-600'
                    }`}
                  >
                    {pct}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      pct < 80 ? 'bg-amber-500' : 'bg-[#0066FF]'
                    }`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>

                {/* Sub-label indicators */}
                <div className="flex items-center justify-between text-[10px] text-slate-400">
                  <span>{remainingApps} applications remaining</span>
                  <span>{hr.pendingInterviews || 0} interviews pending</span>
                </div>

                {onSetTarget && (
                  <div className="pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onSetTarget(hr)}
                      className="px-2.5 py-1 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                    >
                      Adjust Target
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

