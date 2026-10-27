import React, { memo, useState } from "react";
import { Star, Info, TrendingUp, Award } from "lucide-react";
import { CATEGORY_PERFORMANCE_DATA } from "../data/mockManagedHiringData";

const PerformanceAndLeaderboard = memo(function PerformanceAndLeaderboard({
  hrAccounts = [],
  paidActivity = [],
}) {
  const [activeTab, setActiveTab] = useState("all"); // 'all', 'category', or 'leaderboard'
  const [leaderboardTime, setLeaderboardTime] = useState("This month");

  // Sort HRs by monthly performance descending
  const rankedHrs = [...hrAccounts].sort(
    (a, b) => b.paidApplicationsThisMonth - a.paidApplicationsThisMonth
  );

  return (
    <div className="space-y-4">
      {/* View Switcher Tabs */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl border border-slate-200/70">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === "all"
                ? "bg-white text-slate-800 shadow-2xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span>All Analytics & Rankings</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("category")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === "category"
                ? "bg-white text-slate-800 shadow-2xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 text-[#005DF6]" />
            <span>Category Performance</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("leaderboard")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              activeTab === "leaderboard"
                ? "bg-white text-slate-800 shadow-2xs"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <Award className="w-3.5 h-3.5 text-[#005DF6]" />
            <span>Leaderboard & Summary</span>
          </button>
        </div>
      </div>

      {/* View 1: Performance by Job Category & Monthly HR Ranking (Exact Image 3) */}
      {(activeTab === "all" || activeTab === "category") && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Card: Performance by Job Category */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-900 tracking-tight">
                Performance by Job Category
              </h3>
              <p className="text-xs text-slate-400 font-normal mt-0.5">
                Compare internship, fresher and experienced applications.
              </p>

              {/* Progress bars list */}
              <div className="mt-5 space-y-4">
                {CATEGORY_PERFORMANCE_DATA.map((cat) => (
                  <div key={cat.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="font-medium text-slate-700 block text-xs">
                          {cat.name}
                        </span>
                        <span className="text-[11px] text-slate-400 font-normal block mt-0.5">
                          {cat.amount} collected
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-medium text-slate-700 text-xs">
                          {cat.count} · {cat.percentage}%
                        </span>
                      </div>
                    </div>

                    {/* Progress Track */}
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mt-1.5">
                      <div
                        className="h-full bg-[#005DF6] rounded-full transition-all duration-500"
                        style={{ width: `${cat.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Info Callout Banner */}
            <div className="mt-6 p-3 rounded-xl bg-blue-50/70 border border-blue-100/80 text-xs text-[#0A58D0] flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0 text-[#005DF6]" />
              <span>
                Internship is the most common category for this month: 5 of 14 paid applications.
              </span>
            </div>
          </div>

          {/* Right Card: Monthly HR Ranking */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-900 tracking-tight">
                Monthly HR Ranking
              </h3>
              <p className="text-xs text-slate-400 font-normal mt-0.5">
                Ranked by paid applications this month.
              </p>

              {/* Ranked HR List */}
              <div className="mt-5 divide-y divide-slate-100">
                {rankedHrs.map((hr, idx) => (
                  <div
                    key={hr.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-700">
                          {idx + 1}. {hr.name}
                        </span>
                      </div>
                      <span
                        className={`text-[10px] font-normal block mt-0.5 ${
                          hr.status === "Active"
                            ? "text-slate-400"
                            : "text-slate-400"
                        }`}
                      >
                        {hr.status}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium text-slate-700">
                        {hr.paidApplicationsThisMonth}
                      </span>
                      <span className="text-xs font-normal text-slate-400">
                        ₹{hr.amountThisMonth}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View 2: HR Performance & Leaderboard + Selected Period Summary (Exact Image 4) */}
      {(activeTab === "all" || activeTab === "leaderboard") && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Card: HR Performance & Leaderboard */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 tracking-tight">
                    HR Performance & Leaderboard
                  </h3>
                  <p className="text-xs text-slate-400 font-normal mt-0.5">
                    Who receives the most paid applications?
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200/70">
                  THIS MONTH
                </span>
              </div>

              {/* Time filter pills */}
              <div className="flex items-center gap-1.5 mt-3.5">
                {["Today", "This month", "This year", "All time"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setLeaderboardTime(p)}
                    className={`px-3 py-1 rounded-lg text-xs font-normal transition-all cursor-pointer ${
                      leaderboardTime === p
                        ? "bg-slate-100 text-slate-800 font-medium"
                        : "text-slate-400 hover:text-slate-600"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Leaderboard rows with progress bars */}
              <div className="mt-4 space-y-3">
                {rankedHrs.map((hr, idx) => {
                  const maxApps = 3;
                  const pct = Math.round(
                    (hr.paidApplicationsThisMonth / maxApps) * 100
                  );
                  return (
                    <div
                      key={hr.id}
                      className="flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="w-28 shrink-0 flex items-center gap-1.5">
                        <span className="w-4 font-medium text-slate-500">
                          {idx === 0 ? (
                            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 inline" />
                          ) : (
                            idx + 1
                          )}
                        </span>
                        <div>
                          <span className="font-medium text-slate-700 block truncate">
                            {hr.name}
                          </span>
                          <span className="text-[10px] text-slate-400 font-normal block">
                            {hr.status}
                          </span>
                        </div>
                      </div>

                      {/* Bar */}
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#005DF6] rounded-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <span className="w-5 text-right font-medium text-slate-700 shrink-0">
                        {hr.paidApplicationsThisMonth}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Alert */}
            <div className="mt-5 p-3 rounded-xl bg-blue-50/70 border border-blue-100/80 text-xs text-[#0A58D0] font-normal">
              Ananya Mehta is leading this month with 3 paid applications (₹897).
            </div>
          </div>

          {/* Right Card: Selected Period Summary */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-slate-800 tracking-tight">
                Selected Period Summary
              </h3>
              <p className="text-xs text-slate-400 font-normal mt-0.5">
                Calculated from matching transactions
              </p>

              <div className="mt-5 divide-y divide-slate-100 text-xs">
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500 font-normal">
                    Paid applications
                  </span>
                  <span className="font-medium text-slate-700 text-sm">14</span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500 font-normal">
                    Payment amount
                  </span>
                  <span className="font-medium text-slate-700 text-sm">
                    ₹4,186
                  </span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500 font-normal">
                    Average per active HR
                  </span>
                  <span className="font-medium text-slate-700 text-sm">2.8</span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500 font-normal">
                    Interview completed
                  </span>
                  <span className="font-medium text-slate-700 text-sm">7</span>
                </div>

                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-slate-500 font-normal">
                    Interview pending
                  </span>
                  <span className="font-medium text-slate-700 text-sm">7</span>
                </div>
              </div>
            </div>

            {/* Disclaimer Alert */}
            <div className="mt-5 p-3 rounded-xl bg-blue-50/70 border border-blue-100/80 text-xs text-[#0A58D0]">
              Payment totals are based on successful paid application records, not interview status.
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default PerformanceAndLeaderboard;
