import { memo } from "react";
import { DashboardCard, DashboardDataTable } from "./DashboardPrimitives";

const JOBS_INTERNSHIPS_KPIS = [
  {
    id: "total-jobs-posted",
    label: "Total Jobs Posted",
    value: "3,420",
    subtext: "All-time full-time postings",
    labelClassName: "text-slate-800",
    valueClassName: "text-slate-900",
    subtextClassName: "text-blue-600/80",
  },
  {
    id: "total-internships-posted",
    label: "Total Internships Posted",
    value: "1,890",
    subtext: "All-time internship postings",
    labelClassName: "text-slate-800",
    valueClassName: "text-slate-900",
    subtextClassName: "text-blue-600/80",
  },
  {
    id: "active-opportunities",
    label: "Active Opportunities",
    value: "1,284",
    subtext: "Currently accepting applications",
    labelClassName: "text-slate-800",
    valueClassName: "text-slate-900",
    subtextClassName: "text-emerald-700/80",
  },
  {
    id: "expired-opportunities",
    label: "Expired Opportunities",
    value: "4,026",
    subtext: "Past live visibility window",
    labelClassName: "text-slate-800",
    valueClassName: "text-slate-900",
    subtextClassName: "text-amber-700/80",
  },
];

const OPPORTUNITIES_STATUS_ROWS = [
  {
    type: "Full-Time",
    total: "3,420",
    free: "2,410",
    paid: "1,010",
    active: "842",
    applications: "1,48,920",
  },
  {
    type: "Internships",
    total: "1,890",
    free: "1,465",
    paid: "425",
    active: "442",
    applications: "96,480",
  },
];

const OPPORTUNITIES_STATUS_COLUMNS = [
  { key: "type", label: "Post Type", cellClassName: "font-semibold text-slate-800 whitespace-nowrap" },
  { key: "total", label: "Total Posts", cellClassName: "font-bold text-slate-900 tabular-nums" },
  { key: "free", label: "Free Posts", cellClassName: "text-slate-500 tabular-nums" },
  { key: "paid", label: "Paid Posts", cellClassName: "font-bold text-[#1D4ED8] tabular-nums" },
  {
    key: "active",
    label: "Active",
    render: (row) => (
      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 text-[#047857] text-[10.5px] font-semibold tabular-nums">
        {row.active}
      </span>
    ),
  },
  {
    key: "applications",
    label: "Total Applications",
    cellClassName: "font-bold text-[#4F46E5] tabular-nums",
  },
];

const FREE_VS_PAID_MIX = [
  {
    label: "Full-Time (3,420)",
    labelClassName: "text-slate-800",
    freeText: "2,410",
    paidText: "1,010",
    freePercent: 66,
    paidPercent: 28,
  },
  {
    label: "Internships (1,890)",
    labelClassName: "text-[#1D4ED8]",
    freeText: "1,465",
    paidText: "425",
    freePercent: 40,
    paidPercent: 12,
  },
];

function JobsVacanciesUsersSection() {
  return (
    <section id="sec-jobs-internships" className="space-y-4 min-w-0">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          04. Jobs &amp; Internships Analysis
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Total postings, active vs expired status, and free vs paid stacked comparison
        </p>
      </div>

      {/* 4-Column KPI Cards — Compact Platform Overview Scale */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {JOBS_INTERNSHIPS_KPIS.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex flex-col justify-between min-w-0"
          >
            <div className={`text-[11.5px] font-medium leading-snug ${item.labelClassName}`}>
              {item.label}
            </div>
            <div
              className={`text-lg sm:text-xl font-bold tracking-tight mt-2 tabular-nums ${item.valueClassName}`}
            >
              {item.value}
            </div>
            <div className={`text-[11px] mt-1 leading-snug ${item.subtextClassName}`}>
              {item.subtext}
            </div>
          </div>
        ))}
      </div>

      {/* Opportunities Status Breakdown (7 cols) + Free vs Paid Post Mix (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-w-0">
        <div className="lg:col-span-7 min-w-0">
          <DashboardCard
            title="Opportunities Status Breakdown"
            className="h-full min-w-0 overflow-hidden text-[11.5px]"
          >
            <DashboardDataTable
              columns={OPPORTUNITIES_STATUS_COLUMNS}
              rows={OPPORTUNITIES_STATUS_ROWS}
              rowKey={(row) => row.type}
            />
          </DashboardCard>
        </div>

        <div className="lg:col-span-5 min-w-0">
          <DashboardCard
            title="Free vs Paid Post Mix"
            subtitle="Stacked comparison across Full-Time and Internships"
            action={
              <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-600 shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#94A3B8] inline-block" />
                  <span>Free</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#1D4ED8] inline-block" />
                  <span>Paid</span>
                </span>
              </div>
            }
            className="h-full min-w-0"
          >
            <div className="rounded-xl bg-slate-50/70 border border-slate-200/70 p-3.5 space-y-3.5">
              {FREE_VS_PAID_MIX.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className={`text-[11.5px] font-bold ${item.labelClassName}`}>
                    {item.label}
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-200/70 overflow-hidden flex gap-0.5 p-0.5">
                    <div
                      className="h-full rounded-l-full bg-[#94A3B8] transition-all duration-300"
                      style={{ width: `${item.freePercent}%` }}
                    />
                    <div
                      className="h-full rounded-r-full bg-[#1D4ED8] transition-all duration-300"
                      style={{ width: `${item.paidPercent}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    Free: <span className="font-semibold text-slate-700">{item.freeText}</span> · Paid:{" "}
                    <span className="font-semibold text-[#1D4ED8]">{item.paidText}</span>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </div>
    </section>
  );
}

export default memo(JobsVacanciesUsersSection);
