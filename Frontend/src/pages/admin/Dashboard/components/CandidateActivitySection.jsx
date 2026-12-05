import { memo } from "react";
import { DashboardCard , SimpleKpiGrid } from "./DashboardPrimitives";

const CANDIDATE_ACTIVITY_KPIS = [
  {
    id: "new-registrations",
    label: "New Registrations (This Month)",
    value: "1,140",
    subtext: "Joined in December 2026",
    valueClassName: "text-slate-900",
  },
  {
    id: "completed-profile",
    label: "Completed Profile",
    value: "36,480",
    subtext: "100% profile completed",
    valueClassName: "text-slate-900",
  },
  {
    id: "open-to-work",
    label: "Open to Work",
    value: "31,920",
    subtext: "Actively seeking opportunities",
    valueClassName: "text-slate-900",
  },
  {
    id: "job-applications",
    label: "Job Applications",
    value: "2,45,400",
    subtext: "Total applications submitted",
    valueClassName: "text-slate-900",
  },
];

const CANDIDATE_PREFERENCE_ROWS = [
  {
    category: "Internship Only",
    count: 12640,
    display: "12,640",
    shortLabel: "Internship",
    color: "#3B82F6",
    countClassName: "text-slate-900",
  },
  {
    category: "Internship + Fresher Jobs",
    count: 18950,
    display: "18,950",
    shortLabel: "Int + Fresher",
    color: "#1D4ED8",
    countClassName: "text-[#1D4ED8]",
  },
  {
    category: "Fresher Jobs Only",
    count: 11420,
    display: "11,420",
    shortLabel: "Fresher Only",
    color: "#1E3A8A",
    countClassName: "text-slate-900",
  },
  {
    category: "Experienced Jobs",
    count: 5410,
    display: "5,410",
    shortLabel: "Experienced",
    color: "#059669",
    countClassName: "text-slate-900",
  },
];

const PLATFORM_ACTIVITY_ROWS = [
  {
    label: "Free Job Applications",
    value: "1,74,200",
    valueClassName: "text-slate-900",
    isTotal: false,
  },
  {
    label: "Premium Job Applications",
    value: "71,200",
    valueClassName: "text-[#1D4ED8]",
    isTotal: false,
  },
  {
    label: "Career Support Enrollment",
    value: "3,480",
    valueClassName: "text-slate-900",
    isTotal: false,
  },
  {
    label: "Internship Program Enrollment",
    value: "1,145",
    valueClassName: "text-slate-900",
    isTotal: false,
  },
  {
    label: "Corporate Launchpad",
    value: "628",
    valueClassName: "text-slate-900",
    isTotal: false,
  },
  {
    label: "Total Selected Candidates",
    value: "6,840",
    valueClassName: "text-[#059669]",
    isTotal: true,
  },
];

function CandidateActivitySection() {
  const maxPrefCount = Math.max(...CANDIDATE_PREFERENCE_ROWS.map((r) => r.count), 1);

  return (
    <section id="sec-candidate-activity" className="space-y-4 min-w-0">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          06. Candidate Activity &amp; User Management
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Student registrations, profile completion, opportunity preferences, and platform activity summary
        </p>
      </div>

      {/* 4-Column KPI Row — Compact Platform Overview Scale */}
<SimpleKpiGrid
  items={CANDIDATE_ACTIVITY_KPIS}
  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
/>

      {/* Candidate Opportunities Preference (7 cols) + Platform Activity Summary (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-w-0">
        <div className="lg:col-span-7 min-w-0">
          <DashboardCard
            title="Candidate Opportunities Preference"
            className="h-full min-w-0 flex flex-col justify-between"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                    <th className="py-2 pr-4">Category</th>
                    <th className="py-2 text-right">Candidates Count</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[11.5px]">
                  {CANDIDATE_PREFERENCE_ROWS.map((row) => (
                    <tr key={row.category}>
                      <td className="py-2.5 pr-4 font-semibold text-slate-800">
                        {row.category}
                      </td>
                      <td
                        className={`py-2.5 text-right font-bold tabular-nums ${row.countClassName}`}
                      >
                        {row.display}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom Column Chart */}
            <div className="mt-4 pt-3 border-t border-slate-100">
              <div className="grid grid-cols-4 gap-3 sm:gap-5 items-end h-44 px-2">
                {CANDIDATE_PREFERENCE_ROWS.map((bar) => {
                  const fillPct = Math.max(14, Math.round((bar.count / maxPrefCount) * 100));
                  return (
                    <div
                      key={bar.shortLabel}
                      className="flex flex-col items-center justify-end h-full min-w-0"
                    >
                      <div className="w-full max-w-[44px] h-32 bg-slate-200/75 rounded-lg flex flex-col justify-end overflow-hidden p-0">
                        <span className="text-[10px] font-bold text-slate-800 text-center pb-1 tabular-nums">
                          {bar.display}
                        </span>
                        <div
                          className="w-full rounded-t-md transition-all duration-300"
                          style={{
                            height: `${fillPct}%`,
                            backgroundColor: bar.color,
                          }}
                        />
                      </div>
                      <span className="text-[10.5px] font-medium text-slate-500 mt-2 truncate max-w-full">
                        {bar.shortLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </DashboardCard>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <DashboardCard
            title="Platform Activity Summary"
            className="h-full min-w-0"
          >
            <div className="divide-y divide-slate-100">
              {PLATFORM_ACTIVITY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4 text-[11.5px]"
                >
                  <span
                    className={
                      row.isTotal
                        ? "font-bold text-slate-900"
                        : "font-medium text-slate-600"
                    }
                  >
                    {row.label}
                  </span>
                  <span
                    className={`font-bold tabular-nums shrink-0 ${row.valueClassName}`}
                  >
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>
    </section>
  );
}

export default memo(CandidateActivitySection);
