
const getRankBadgeClass = (idx) => {
  if (idx === 0) return 'bg-amber-100 text-amber-800';
  if (idx === 1) return 'bg-slate-200 text-slate-700';
  if (idx === 2) return 'bg-amber-50 text-amber-700';
  return 'bg-slate-100 text-slate-500';
};

export default function HRLeaderboard({
  rankedHrList = [],
  sortedData,
  reportPeriod = 'This month',
  onSelectHR,
}) {
  const list = sortedData || rankedHrList || [];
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
        {list.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400">
            No active team records to rank for this period.
          </div>
        ) : (
          list.map((hr, idx) => {
            const targetVal = hr.target || 0;
            const appsVal = hr.applications || 0;
            const pct = targetVal > 0 ? Math.round((appsVal / targetVal) * 100) : 0;
            return (
              <button
                type="button"
                key={hr.id || hr.hrId || idx}
                onClick={() => onSelectHR?.(hr)}
                className="w-full text-left flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-slate-50/30 hover:bg-slate-50/70 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs ${getRankBadgeClass(idx)}`}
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
                  <p className="font-bold text-slate-900 text-sm">{appsVal}</p>
                  <p className="text-[10px] text-slate-400">applications</p>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

