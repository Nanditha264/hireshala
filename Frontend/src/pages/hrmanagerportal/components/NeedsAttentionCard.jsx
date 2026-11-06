import React from 'react';

export default function NeedsAttentionCard({ needsAttentionList = [] }) {
  return (
    <div
      id="needs-attention"
      className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4 scroll-mt-20"
    >
      <div>
        <h3 className="text-base font-bold text-slate-900">Needs Attention</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          HRs who are currently below their monthly target.
        </p>
      </div>

      <div className="space-y-3">
        {needsAttentionList.map((hr) => {
          const pct = hr.target > 0 ? Math.round((hr.applications / hr.target) * 100) : 0;
          const remainingApps = Math.max(hr.target - hr.applications, 0);

          return (
            <div key={hr.id} className="p-3 rounded-xl border border-slate-100 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900">{hr.name}</span>
                  <span className="text-[10px] text-slate-400 ml-1.5">
                    {hr.hrId} · {hr.applications} of {hr.target} applications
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
                    pct < 80 ? 'bg-amber-500' : 'bg-[#003996]'
                  }`}
                  style={{ width: `${Math.min(pct, 100)}%` }}
                />
              </div>

              {/* Sub-label indicators */}
              <div className="flex items-center justify-between text-[10px] text-slate-400">
                <span>{remainingApps} applications remaining</span>
                <span>{hr.pendingInterviews} interviews pending</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

