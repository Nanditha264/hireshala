import { memo } from "react";
import { DashboardCard , SimpleKpiGrid} from "./DashboardPrimitives";

const LIVE_VACANCY_KPIS = [
  {
    id: "total-live-vacancies",
    label: "Total Live Vacancies",
    value: "4,680",
    labelClassName: "text-slate-900",
    valueClassName: "text-slate-700",
  },
  {
    id: "full-time-vacancies",
    label: "Full-Time Vacancies",
    value: "3,110",
    labelClassName: "text-slate-900",
    valueClassName: "text-slate-700",
  },
  {
    id: "internship-vacancies",
    label: "Internship Vacancies",
    value: "1,570",
    labelClassName: "text-slate-900",
    valueClassName: "text-slate-700",
  },
  {
    id: "freshers-vacancies",
    label: "Freshers Vacancies",
    value: "2,140",
    labelClassName: "text-slate-900",
    valueClassName: "text-slate-700",
  },
  {
    id: "experienced-vacancies",
    label: "Experienced Vacancies",
    value: "970",
    labelClassName: "text-slate-900",
    valueClassName: "text-slate-700",
  },
  {
    id: "premium-opps-vacancies",
    label: "Premium Opps Vacancies",
    value: "645",
    labelClassName: "text-slate-900",
    valueClassName: "text-slate-700",
  },
];

const VACANCY_TYPE_BARS = [
  {
    label: "Full-Time",
    count: 3110,
    display: "3,110",
    color: "#1c294e",
    valueClassName: "text-slate-800",
    labelClassName: "text-slate-600",
  },
  {
    label: "Internship",
    count: 1570,
    display: "1,570",
    color: "#097f4c",
    valueClassName: "text-[#0284C7]",
    labelClassName: "text-[#0284C7]",
  },
  {
    label: "Fresher",
    count: 2140,
    display: "2,140",
    color: "#4F46E5",
    valueClassName: "text-[#4F46E5]",
    labelClassName: "text-[#4F46E5]",
  },
  {
    label: "Experienced",
    count: 970,
    display: "970",
    color: "#D97706",
    valueClassName: "text-[#B45309]",
    labelClassName: "text-[#B45309]",
  },
  {
    label: "Premium",
    count: 645,
    display: "645",
    color: "#4aac8d",
    valueClassName: "text-[#047857]",
    labelClassName: "text-[#047857]",
  },
];

const WORK_MODE_ITEMS = [
  {
    mode: "On-site",
    countText: "2,430 (51.9%)",
    percent: 51.9,
    barClassName: "bg-[#1E3A8A]",
    modeClassName: "text-slate-800",
    valueClassName: "text-slate-900",
  },
  {
    mode: "Remote",
    countText: "860 (18.4%)",
    percent: 18.4,
    barClassName: "bg-[#059669]",
    modeClassName: "text-[#047857]",
    valueClassName: "text-[#047857]",
  },
  {
    mode: "Hybrid",
    countText: "1,390 (29.7%)",
    percent: 29.7,
    barClassName: "bg-[#1D4ED8]",
    modeClassName: "text-[#1D4ED8]",
    valueClassName: "text-[#1D4ED8]",
  },
];

function LiveVacanciesSection() {
  const maxBarCount = Math.max(...VACANCY_TYPE_BARS.map((b) => b.count), 1);

  return (
    <section id="sec-live-vacancies" className="space-y-4 min-w-0">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          05. Live Vacancies on Hireshala
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Open seat counts by experience level, vacancy type, and work mode
        </p>
      </div>

      {/* 6-Column KPI Row — Compact Platform Overview Scale */}
      <SimpleKpiGrid
  items={LIVE_VACANCY_KPIS}
  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5"
/>

      {/* Vacancy Type Distribution (7 cols) + Work Mode Vacancy Distribution (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-w-0">
        <div className="lg:col-span-7 min-w-0">
          <DashboardCard
            title="Vacancy Type Distribution"
            subtitle="Full-Time, Internship, Fresher, Experienced & Premium Opportunities"
            className="h-full min-w-0"
          >
            <div className="rounded-xl bg-slate-50/80 border border-slate-200/70 p-4 sm:p-5">
              <div className="grid grid-cols-5 gap-2 sm:gap-4 items-end h-56">
                {VACANCY_TYPE_BARS.map((bar) => {
                  const fillPct = Math.max(10, Math.round((bar.count / maxBarCount) * 100));
                  return (
                    <div
                      key={bar.label}
                      className="flex flex-col items-center h-full justify-end min-w-0"
                    >
                      <span
                        className={`text-[10.5px] font-bold mb-1.5 tabular-nums ${bar.valueClassName}`}
                      >
                        {bar.display}
                      </span>
                      <div className="w-full max-w-[44px] h-40 bg-slate-200/75 rounded-lg flex flex-col justify-end overflow-hidden">
                        <div
                          className="w-full rounded-t-md transition-all duration-300"
                          style={{
                            height: `${fillPct}%`,
                            backgroundColor: bar.color,
                          }}
                        />
                      </div>
                      <span
                        className={`text-[11px] font-medium mt-2 truncate max-w-full ${bar.labelClassName}`}
                      >
                        {bar.label}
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
            title="Work Mode Vacancy Distribution"
            subtitle="On-site, Remote, and Hybrid open seats across live roles"
            className="h-full min-w-0"
          >
            <div className="rounded-xl bg-slate-50/70 border border-slate-200/70 p-4 sm:p-5 h-full flex flex-col justify-center space-y-4">
              {WORK_MODE_ITEMS.map((item) => (
                <div key={item.mode} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className={`font-semibold ${item.modeClassName}`}>{item.mode}</span>
                    <span className={`font-bold tabular-nums ${item.valueClassName}`}>
                      {item.countText}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${item.barClassName}`}
                      style={{ width: `${item.percent}%` }}
                    />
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

export default memo(LiveVacanciesSection);
