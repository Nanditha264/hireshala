import { memo, useState, useMemo } from "react";
import { Star, Info } from "lucide-react";

// Period-specific dynamic metrics ensuring all cards update smoothly
const PERIOD_DATA = {
  Today: {
    badge: "TODAY",
    periodLabel: "today",
    rankingTitle: "Today's HR Ranking",
    rankingSubtitle: "Ranked by paid applications today.",
    summary: {
      paidApplications: 6,
      paymentAmount: "1,794",
      avgPerActiveHr: "1.2",
      interviewCompleted: 4,
      interviewPending: 2,
    },
    leaderboardHrs: [
      { id: "hr_1", name: "Ananya Mehta", status: "Active", apps: 2, amount: 598 },
      { id: "hr_5", name: "Neha Gupta", status: "Active", apps: 2, amount: 598 },
      { id: "hr_3", name: "Priya Sharma", status: "Active", apps: 1, amount: 299 },
      { id: "hr_2", name: "Rahul Verma", status: "Active", apps: 1, amount: 299 },
      { id: "hr_6", name: "Arjun Patel", status: "Active", apps: 0, amount: 0 },
      { id: "hr_4", name: "Karan Singh", status: "Inactive", apps: 0, amount: 0 },
    ],
    categories: [
      { id: "internships", name: "Internships", count: 3, percentage: 50, amount: "₹897" },
      { id: "freshers", name: "Fresher jobs", count: 2, percentage: 33, amount: "₹598" },
      { id: "experienced", name: "Experienced jobs", count: 1, percentage: 17, amount: "₹299" },
    ],
    topAlert: "Ananya Mehta is leading today with 2 paid applications (₹598).",
    categoryAlert: "Internship is the most common category for today: 3 of 6 paid applications.",
  },
  "This month": {
    badge: "THIS MONTH",
    periodLabel: "this month",
    rankingTitle: "Monthly HR Ranking",
    rankingSubtitle: "Ranked by paid applications this month.",
    summary: {
      paidApplications: 14,
      paymentAmount: "4,186",
      avgPerActiveHr: "2.8",
      interviewCompleted: 7,
      interviewPending: 7,
    },
    leaderboardHrs: [
      { id: "hr_1", name: "Ananya Mehta", status: "Active", apps: 3, amount: 897 },
      { id: "hr_3", name: "Priya Sharma", status: "Active", apps: 3, amount: 897 },
      { id: "hr_5", name: "Neha Gupta", status: "Active", apps: 3, amount: 897 },
      { id: "hr_2", name: "Rahul Verma", status: "Active", apps: 2, amount: 598 },
      { id: "hr_6", name: "Arjun Patel", status: "Active", apps: 2, amount: 598 },
      { id: "hr_4", name: "Karan Singh", status: "Inactive", apps: 1, amount: 299 },
    ],
    categories: [
      { id: "internships", name: "Internships", count: 5, percentage: 36, amount: "₹1,495" },
      { id: "freshers", name: "Fresher jobs", count: 5, percentage: 36, amount: "₹1,495" },
      { id: "experienced", name: "Experienced jobs", count: 4, percentage: 29, amount: "₹1,196" },
    ],
    topAlert: "Ananya Mehta is leading this month with 3 paid applications (₹897).",
    categoryAlert: "Internship is the most common category for this month: 5 of 14 paid applications.",
  },
  "This year": {
    badge: "THIS YEAR",
    periodLabel: "this year",
    rankingTitle: "Yearly HR Ranking",
    rankingSubtitle: "Ranked by paid applications this year.",
    summary: {
      paidApplications: 168,
      paymentAmount: "50,232",
      avgPerActiveHr: "33.6",
      interviewCompleted: 98,
      interviewPending: 70,
    },
    leaderboardHrs: [
      { id: "hr_1", name: "Ananya Mehta", status: "Active", apps: 42, amount: 12558 },
      { id: "hr_3", name: "Priya Sharma", status: "Active", apps: 36, amount: 10764 },
      { id: "hr_5", name: "Neha Gupta", status: "Active", apps: 33, amount: 9867 },
      { id: "hr_2", name: "Rahul Verma", status: "Active", apps: 28, amount: 8372 },
      { id: "hr_6", name: "Arjun Patel", status: "Active", apps: 21, amount: 6279 },
      { id: "hr_4", name: "Karan Singh", status: "Inactive", apps: 8, amount: 2392 },
    ],
    categories: [
      { id: "internships", name: "Internships", count: 68, percentage: 40, amount: "₹20,332" },
      { id: "freshers", name: "Fresher jobs", count: 58, percentage: 35, amount: "₹17,342" },
      { id: "experienced", name: "Experienced jobs", count: 42, percentage: 25, amount: "₹12,558" },
    ],
    topAlert: "Ananya Mehta is leading this year with 42 paid applications (₹12,558).",
    categoryAlert: "Internship is the most common category for this year: 68 of 168 paid applications.",
  },
  "All time": {
    badge: "ALL TIME",
    periodLabel: "all time",
    rankingTitle: "All-Time HR Ranking",
    rankingSubtitle: "Ranked by paid applications all time.",
    summary: {
      paidApplications: 320,
      paymentAmount: "95,680",
      avgPerActiveHr: "64.0",
      interviewCompleted: 192,
      interviewPending: 128,
    },
    leaderboardHrs: [
      { id: "hr_1", name: "Ananya Mehta", status: "Active", apps: 82, amount: 24518 },
      { id: "hr_3", name: "Priya Sharma", status: "Active", apps: 70, amount: 20930 },
      { id: "hr_5", name: "Neha Gupta", status: "Active", apps: 62, amount: 18538 },
      { id: "hr_2", name: "Rahul Verma", status: "Active", apps: 54, amount: 16146 },
      { id: "hr_6", name: "Arjun Patel", status: "Active", apps: 38, amount: 11362 },
      { id: "hr_4", name: "Karan Singh", status: "Inactive", apps: 14, amount: 4186 },
    ],
    categories: [
      { id: "internships", name: "Internships", count: 134, percentage: 42, amount: "₹40,066" },
      { id: "freshers", name: "Fresher jobs", count: 110, percentage: 34, amount: "₹32,890" },
      { id: "experienced", name: "Experienced jobs", count: 76, percentage: 24, amount: "₹22,724" },
    ],
    topAlert: "Ananya Mehta is leading all time with 82 paid applications (₹24,518).",
    categoryAlert: "Internship is the most common category for all time: 134 of 320 paid applications.",
  },
};

const PerformanceAndLeaderboard = memo(function PerformanceAndLeaderboard({
  hrAccounts = [],
}) {
  // Independent period states for each card
  const [leaderboardPeriod, setLeaderboardPeriod] = useState("This month");
  const [summaryPeriod, setSummaryPeriod] = useState("This month");
  const [categoryPeriod, setCategoryPeriod] = useState("This month");
  const [rankingPeriod, setRankingPeriod] = useState("All time");

  // Helper to merge live HR data
  const getPeriodData = useMemo(() => {
    return (period) => {
      const periodConf = PERIOD_DATA[period] || PERIOD_DATA["This month"];
      const mergedHrs = periodConf.leaderboardHrs.map((hrItem) => {
        const liveHr = hrAccounts.find(
          (h) => h.id === hrItem.id || h.name === hrItem.name
        );
        if (liveHr) {
          return {
            ...hrItem,
            name: liveHr.name || hrItem.name,
            status: liveHr.status || hrItem.status,
          };
        }
        return hrItem;
      });

      return {
        ...periodConf,
        leaderboardHrs: mergedHrs,
      };
    };
  }, [hrAccounts]);

  const leaderboardData = useMemo(() => getPeriodData(leaderboardPeriod), [getPeriodData, leaderboardPeriod]);
  const summaryData = useMemo(() => getPeriodData(summaryPeriod), [getPeriodData, summaryPeriod]);
  const categoryData = useMemo(() => getPeriodData(categoryPeriod), [getPeriodData, categoryPeriod]);
  const rankingData = useMemo(() => getPeriodData(rankingPeriod), [getPeriodData, rankingPeriod]);

  const maxLeaderboardApps = useMemo(() => {
    return Math.max(...leaderboardData.leaderboardHrs.map((h) => h.apps), 1);
  }, [leaderboardData.leaderboardHrs]);

  return (
    <div className="space-y-4 font-['Inter',sans-serif]">
      {/* Row 1: 1 No. pe "HR Performance & Leaderboard" aur Saath me "Selected Period Summary" */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Card 1 (1 No. pe): HR Performance & Leaderboard (Exact Image 4) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800 tracking-tight">
                  HR Performance & Leaderboard
                </h3>
                <p className="text-xs text-slate-400 font-normal mt-0.5">
                  Who receives the most paid applications?
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200/70">
                {leaderboardData.badge}
              </span>
            </div>

            {/* Time filter pills matching reference */}
            <div className="flex items-center gap-1.5 mt-3.5">
              {["Today", "This month", "This year", "All time"].map((p) => {
                const isActive = leaderboardPeriod === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setLeaderboardPeriod(p)}
                    className={`px-3.5 py-1 rounded-full text-xs transition-all cursor-pointer ${
                      isActive
                        ? "bg-blue-50/80 text-[#005DF6] font-medium"
                        : "text-slate-500 hover:text-slate-700 font-normal"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            {/* Leaderboard rows with progress bars */}
            <div className="mt-4 space-y-3">
              {leaderboardData.leaderboardHrs.map((hr, idx) => {
                const pct =
                  maxLeaderboardApps > 0
                    ? Math.round((hr.apps / maxLeaderboardApps) * 100)
                    : 0;
                return (
                  <div
                    key={hr.id}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="w-28 shrink-0 flex items-center gap-1.5">
                      <span className="w-4 font-medium text-slate-400">
                        {idx === 0 ? (
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 inline" />
                        ) : (
                          idx + 1
                        )}
                      </span>
                      <div className="min-w-0">
                        <span className="font-medium text-slate-700 block truncate">
                          {hr.name}
                        </span>
                        <span className="text-[10px] text-slate-400 font-normal block">
                          {hr.status}
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#005DF6] rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.max(pct, hr.apps > 0 ? 5 : 0)}%`,
                        }}
                      />
                    </div>

                    <span className="w-5 text-right font-medium text-slate-700 shrink-0">
                      {hr.apps}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dynamic Alert Banner */}
          <div className="mt-5 p-3 rounded-xl bg-blue-50/70 border border-blue-100/80 text-xs text-[#0A58D0] font-normal">
            {leaderboardData.topAlert}
          </div>
        </div>

        {/* Card 2: Selected Period Summary (Exact Image 4) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800 tracking-tight">
                  Selected Period Summary
                </h3>
                <p className="text-xs text-slate-400 font-normal mt-0.5">
                  Calculated from matching transactions
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200/70">
                {summaryData.badge}
              </span>
            </div>

            {/* Time filter pills */}
            <div className="flex items-center gap-1.5 mt-3.5">
              {["Today", "This month", "This year", "All time"].map((p) => {
                const isActive = summaryPeriod === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setSummaryPeriod(p)}
                    className={`px-3.5 py-1 rounded-full text-xs transition-all cursor-pointer ${
                      isActive
                        ? "bg-blue-50/80 text-[#005DF6] font-medium"
                        : "text-slate-500 hover:text-slate-700 font-normal"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 divide-y divide-slate-100 text-xs">
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-normal">
                  Paid applications
                </span>
                <span className="font-medium text-slate-700 text-sm">
                  {summaryData.summary.paidApplications}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-normal">
                  Payment amount
                </span>
                <span className="font-medium text-slate-700 text-sm">
                  ₹{summaryData.summary.paymentAmount}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-normal">
                  Average per active HR
                </span>
                <span className="font-medium text-slate-700 text-sm">
                  {summaryData.summary.avgPerActiveHr}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-normal">
                  Interview completed
                </span>
                <span className="font-medium text-slate-700 text-sm">
                  {summaryData.summary.interviewCompleted}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500 font-normal">
                  Interview pending
                </span>
                <span className="font-medium text-slate-700 text-sm">
                  {summaryData.summary.interviewPending}
                </span>
              </div>
            </div>
          </div>

          {/* Disclaimer Alert */}
          <div className="mt-5 p-3 rounded-xl bg-blue-50/70 border border-blue-100/80 text-xs text-[#0A58D0] font-normal">
            Payment totals are based on successful paid application records, not interview status.
          </div>
        </div>
      </div>

      {/* Row 2: Performance by Job Category & All-Time HR Ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Card 3: Performance by Job Category (Exact Image 3) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800 tracking-tight">
                  Performance by Job Category
                </h3>
                <p className="text-xs text-slate-400 font-normal mt-0.5">
                  Compare internship, fresher and experienced applications.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200/70">
                {categoryData.badge}
              </span>
            </div>

            {/* Time filter pills */}
            <div className="flex items-center gap-1.5 mt-3.5">
              {["Today", "This month", "This year", "All time"].map((p) => {
                const isActive = categoryPeriod === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setCategoryPeriod(p)}
                    className={`px-3.5 py-1 rounded-full text-xs transition-all cursor-pointer ${
                      isActive
                        ? "bg-blue-50/80 text-[#005DF6] font-medium"
                        : "text-slate-500 hover:text-slate-700 font-normal"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            {/* Category progress bars */}
            <div className="mt-5 space-y-4">
              {categoryData.categories.map((cat) => (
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

          {/* Dynamic Info Callout Banner */}
          <div className="mt-6 p-3 rounded-xl bg-blue-50/70 border border-blue-100/80 text-xs text-[#0A58D0] font-normal flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0 text-[#005DF6]" />
            <span>{categoryData.categoryAlert}</span>
          </div>
        </div>

        {/* Card 4: All-Time HR Ranking (Exact Image 3) */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800 tracking-tight">
                  {rankingPeriod === "All time" ? "All-Time HR Ranking" : rankingData.rankingTitle}
                </h3>
                <p className="text-xs text-slate-400 font-normal mt-0.5">
                  Ranked by paid applications {rankingPeriod.toLowerCase()}.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wider uppercase bg-slate-100 text-slate-600 border border-slate-200/70">
                {rankingData.badge}
              </span>
            </div>

            {/* Time filter pills */}
            <div className="flex items-center gap-1.5 mt-3.5">
              {["Today", "This month", "This year", "All time"].map((p) => {
                const isActive = rankingPeriod === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setRankingPeriod(p)}
                    className={`px-3.5 py-1 rounded-full text-xs transition-all cursor-pointer ${
                      isActive
                        ? "bg-blue-50/80 text-[#005DF6] font-medium"
                        : "text-slate-500 hover:text-slate-700 font-normal"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            {/* Ranked HR List */}
            <div className="mt-5 divide-y divide-slate-100">
              {rankingData.leaderboardHrs.map((hr, idx) => (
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
                    <span className="text-[10px] font-normal block mt-0.5 text-slate-400">
                      {hr.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-medium text-slate-700">
                      {hr.apps} apps
                    </span>
                    <span className="text-xs font-normal text-slate-500 min-w-[65px] text-right">
                      ₹{hr.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ranking Footer Alert */}
          <div className="mt-6 p-3 rounded-xl bg-blue-50/70 border border-blue-100/80 text-xs text-[#0A58D0] font-normal">
            {rankingData.topAlert}
          </div>
        </div>
      </div>
    </div>
  );
});

export default PerformanceAndLeaderboard;
