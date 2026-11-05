import React from 'react';

export default function HRLeaderboard({ rankedHrList = [], reportPeriod = 'This month' }) {
  return (
    <div
      id="hr-leaderboard"
      className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4 scroll-mt-20"
    >
      <div>
        <h3 className="text-base font-bold text-slate-900">Total HR Performance Board</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Ranked by applications received in {reportPeriod}.
        </p>
      </div>

      <div className="space-y-3">
        {rankedHrList.map((hr, idx) => {
          const pct = hr.target > 0 ? Math.round((hr.applications / hr.target) * 100) : 0;
          return (
            <div
              key={hr.id}
              className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/30 hover:bg-slate-50/70 transition-all"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${
                    idx === 0
                      ? 'bg-amber-100 text-amber-800'
                      : idx === 1
                      ? 'bg-slate-200 text-slate-700'
                      : idx === 2
                      ? 'bg-amber-50 text-amber-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {idx + 1}
                </span>
                <div>
                  <p className="font-bold text-slate-900 text-xs">{hr.name}</p>
                  <p className="text-[10px] text-slate-400">
                    {hr.hrId} · {pct}% target achieved
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-slate-900 text-sm">{hr.applications}</p>
                <p className="text-[10px] text-slate-400">applications</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

