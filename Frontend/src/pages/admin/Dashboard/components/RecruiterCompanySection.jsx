import { memo } from "react";
import { DashboardCard } from "./DashboardPrimitives";

const RECRUITER_ANALYSIS_KPIS = [
  {
    id: "total-recruiter-accounts",
    label: "Total Recruiter Accounts",
    value: "1,640",
    valueClassName: "text-slate-900",
  },
  {
    id: "verified-recruiters",
    label: "Verified Recruiters",
    value: "1,412",
    valueClassName: "text-[#059669]",
  },
  {
    id: "under-verification",
    label: "Under Verification",
    value: "164",
    valueClassName: "text-[#D97706]",
  },
  {
    id: "blocked-recruiters",
    label: "Blocked",
    value: "64",
    valueClassName: "text-[#E11D48]",
  },
];

const RECRUITER_PLAN_ROWS = [
  {
    company: "PayPulse FinTech India Ltd.",
    recruiters: "14",
    totalPosts: "118",
    freePosts: "52",
    paidPosts: "66",
    selected: "184",
  },
  {
    company: "CloudScale Technologies Pvt. Ltd.",
    recruiters: "11",
    totalPosts: "94",
    freePosts: "46",
    paidPosts: "48",
    selected: "142",
  },
  {
    company: "Kaveri Retail Ventures",
    recruiters: "9",
    totalPosts: "81",
    freePosts: "39",
    paidPosts: "42",
    selected: "119",
  },
  {
    company: "NorthStar Logistics Corp.",
    recruiters: "8",
    totalPosts: "68",
    freePosts: "40",
    paidPosts: "28",
    selected: "96",
  },
];

function RecruiterCompanySection() {
  return (
    <section id="sec-recruiter-company" className="space-y-4 min-w-0">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          07.Recruiter &amp; Company Analysis
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Verification statuses and company-wise recruiter plan performance
        </p>
      </div>

      {/* 4-Column KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {RECRUITER_ANALYSIS_KPIS.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex flex-col justify-between min-w-0"
          >
            <div className="text-[11.5px] font-medium text-slate-600 leading-snug">
              {item.label}
            </div>
            <div
              className={`text-lg sm:text-xl font-bold tracking-tight mt-2 tabular-nums ${item.valueClassName}`}
            >
              {item.value}
            </div>
          </div>
        ))}
      </div>

      {/* Recruiter Plan Performance Table */}
      <DashboardCard
        title="Recruiter Plan Performance"
        className="min-w-0"
      >
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                <th className="py-2 pr-4">Company Name</th>
                <th className="py-2 px-3">Total Recruiters</th>
                <th className="py-2 px-3">Total Posts</th>
                <th className="py-2 px-3">Free Posts</th>
                <th className="py-2 px-3">Paid Posts</th>
                <th className="py-2 pl-3 pr-2">Selected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11.5px]">
              {RECRUITER_PLAN_ROWS.map((row) => (
                <tr key={row.company}>
                  <td className="py-2.5 pr-4 font-semibold text-slate-800 whitespace-nowrap">
                    {row.company}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 tabular-nums whitespace-nowrap">
                    {row.recruiters}
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-800 tabular-nums whitespace-nowrap">
                    {row.totalPosts}
                  </td>
                  <td className="py-2.5 px-3 text-slate-600 tabular-nums whitespace-nowrap">
                    {row.freePosts}
                  </td>
                  <td className="py-2.5 px-3 font-bold text-[#1D4ED8] tabular-nums whitespace-nowrap">
                    {row.paidPosts}
                  </td>
                  <td className="py-2.5 pl-3 pr-2 font-bold text-[#059669] tabular-nums whitespace-nowrap">
                    {row.selected}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </section>
  );
}

export default memo(RecruiterCompanySection);
