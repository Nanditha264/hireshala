import { memo, useState, useMemo } from "react";
import {
  KpiCard,
  DashboardCard,
  SimpleKpiGrid,
} from "./DashboardPrimitives";
import {
  PLATFORM_OVERVIEW_CARDS,
  MODEL_WISE_BUSINESS_CARDS,
} from "../data/masterDashboardData";

function MiniModelChart({ chart }) {
  if (!chart) return null;

  if (chart.type === "donut") {
    const r = 18;
    const c = 2 * Math.PI * r;
    const activeDash = ((chart.percent ?? 32) / 100) * c;

    return (
      <div className="mt-auto pt-3">
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-[10.5px] font-semibold text-slate-700 leading-snug">
              {chart.title}
            </span>
            {chart.rightText && (
              <span className="text-[10.5px] font-bold text-amber-600 text-right leading-snug shrink-0">
                {chart.rightText}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 44 44" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle cx="22" cy="22" r={r} fill="none" stroke="#E2E8F0" strokeWidth="5" />
                <circle
                  cx="22"
                  cy="22"
                  r={r}
                  fill="none"
                  stroke="#1D63ED"
                  strokeWidth="5"
                  strokeDasharray={`${activeDash} ${c - activeDash}`}
                />
              </svg>
              <span className="absolute text-[10px] font-bold text-slate-800">
                {chart.percent ?? 32}%
              </span>
            </div>

            <div className="flex-1 space-y-1.5 text-[10px]">
              {chart.items.map((item) => (
                <div key={item.label} className="space-y-0.5">
                  <div className="flex justify-between font-medium text-slate-700">
                    <span>{item.label}</span>
                    <span className="tabular-nums">{item.valueText}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${item.percent}%`, backgroundColor: item.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (chart.type === "columns" || chart.type === "funnel") {
    const maxStepVal = Math.max(...chart.items.map((i) => i.value ?? i.percent ?? 1), 1);

    return (
      <div className="mt-auto pt-3">
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 p-3">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-[10.5px] font-semibold text-slate-700 leading-snug">
              {chart.title}
            </span>
            {chart.badge && (
              <span className="text-[10.5px] font-bold text-[#1D4ED8] text-right leading-snug shrink-0">
                {chart.badge}
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 items-end h-24 pt-2">
            {chart.items.map((step, idx) => {
              const rawVal = step.value ?? step.percent ?? 0;
              const heightPct = Math.max(14, Math.round((rawVal / maxStepVal) * 100));
              const fallbackColors = ["#1D4ED8", "#2563EB", "#0D9488"];
              const barColor = step.color || fallbackColors[idx % fallbackColors.length];

              return (
                <div
                  key={step.label}
                  className="flex flex-col items-center justify-end h-full min-w-0"
                >
                  <div className="w-full max-w-[36px] h-16 flex flex-col items-center justify-end">
                    <span className="text-[10px] font-bold text-slate-800 mb-1 tabular-nums leading-none">
                      {step.valueText}
                    </span>
                    <div
                      className="w-full rounded-t-md transition-all duration-300"
                      style={{
                        height: `${heightPct}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-slate-500 mt-1.5 truncate max-w-full">
                    {step.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const maxVal = Math.max(...chart.items.map((i) => i.value), 1);

  return (
    <div className="mt-auto pt-3 border-t border-slate-100">
      <div className="flex items-center justify-between text-[10.5px] mb-2">
        <span className="font-semibold text-slate-700">{chart.title}</span>
        <span className="font-semibold text-blue-600">{chart.badge}</span>
      </div>
      <div className="flex items-end justify-between gap-2 h-20 pt-3 px-1">
        {chart.items.map((bar) => {
          const heightPct = Math.max(12, Math.round((bar.value / maxVal) * 100));
          return (
            <div key={bar.label} className="flex-1 flex flex-col items-center justify-end h-full">
              <span className="text-[10px] font-semibold text-slate-700 mb-1 tabular-nums">
                {bar.label}
              </span>
              <div
                className="w-5 rounded-t-sm transition-all duration-300"
                style={{ height: `${heightPct * 0.45}px`, backgroundColor: bar.color }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

const BusinessModelCard = memo(function BusinessModelCard({ card }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs hover:border-slate-300/80 transition-colors flex flex-col">
      <div className="flex items-start gap-2.5 mb-4">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-slate-800 leading-snug">
            {card.title}
          </h3>
          <p className="text-[11px] font-normal text-slate-400 mt-0.5 leading-snug">
            {card.subtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-3.5">
        {card.metrics.map((metric) => (
          <div key={metric.label} className="min-w-0">
            <div className="text-[11px] font-normal text-slate-500 leading-snug">
              {metric.label}
            </div>
            <div className="text-[16px] sm:text-[17px] font-semibold text-slate-800 tracking-tight mt-0.5 tabular-nums">
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {card.rulesBox && (
        <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/70 px-3.5 py-2.5 mb-3.5">
          <div className="text-[11px] font-semibold text-slate-700 mb-1">
            {card.rulesBox.title}
          </div>
          <ul className="space-y-0.5 text-[10.5px] font-normal text-slate-500 leading-relaxed">
            {card.rulesBox.items.map((rule) => (
              <li key={rule} className="flex items-start gap-1.5">
                <span className="text-slate-400 select-none">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {card.revenue && (
        <div className="mb-3.5 pt-0.5">
          <div className="text-[11px] font-normal text-slate-500">
            {card.revenue.label}
          </div>
          <div className="text-[16px] sm:text-[17px] font-semibold text-slate-800 tracking-tight mt-0.5 tabular-nums">
            {card.revenue.value}
          </div>
        </div>
      )}

      {card.chart && <MiniModelChart chart={card.chart} />}

      {(card.footer || card.footerSegments) && (
        <p className="mt-auto pt-3 border-t border-slate-100 text-[10.5px] font-normal text-slate-400 leading-relaxed">
          {card.footerSegments
            ? card.footerSegments.map((seg) => (
                <span key={seg.label}>
                  <span className="font-medium text-slate-600">
                    {seg.label}
                  </span>
                  {seg.text}
                </span>
              ))
            : card.footer}
        </p>
      )}
    </div>
  );
});
const REVENUE_ANALYSIS_KPIS = [
  {
    id: "total-revenue",
    label: "Total Revenue",
    value: "₹1,48,65,400",
    subtext: "All-time successful revenue",
    labelClassName: "text-slate-600",
    valueClassName: "text-slate-900",
    subtextClassName: "text-slate-500",
  },
  {
    id: "todays-revenue",
    label: "Today's Revenue",
    value: "₹1,42,890",
    subtext: "Successful transactions today",
    labelClassName: "text-slate-600",
    valueClassName: "text-slate-900",
    subtextClassName: "text-slate-500",
  },
  {
    id: "this-month-revenue",
    label: "This Month Revenue",
    value: "₹3,18,500",
    subtext: "December 2026 collections",
    labelClassName: "text-slate-600",
    valueClassName: "text-slate-900",
    subtextClassName: "text-slate-500",
  },
  {
    id: "this-year-revenue",
    label: "This Year Revenue",
    value: "₹1,12,40,900",
    subtext: "Calendar year 2026 total",
    labelClassName: "text-slate-600",
    valueClassName: "text-slate-900",
    subtextClassName: "text-slate-500",
  },
];

const REVENUE_GROWTH_BARS = [
  { month: "Jul", amountLakhs: 14.2, label: "₹14.2L", color: "#344164", valueClassName: "text-[#1D4ED8]" },
  { month: "Aug", amountLakhs: 16.5, label: "₹16.5L", color: "#77d1a5", valueClassName: "text-[#1D4ED8]" },
  { month: "Sep", amountLakhs: 17.8, label: "₹17.8L", color: "#a9d41a", valueClassName: "text-[#1D4ED8]" },
  { month: "Oct", amountLakhs: 19.6, label: "₹19.6L", color: "#8a8810", valueClassName: "text-[#1D4ED8]" },
  { month: "Nov", amountLakhs: 21.4, label: "₹21.4L", color: "#2f1a2a", valueClassName: "text-slate-900" },
  { month: "Dec", amountLakhs: 3.19, label: "₹3.19L", color: "#3B82F6", valueClassName: "text-[#2563EB]" },
];

const SERVICE_REVENUE_ITEMS = [
  { label: "Corporate Launchpad", amount: "₹48,60,000", percent: 33, color: "#1E3A8A", amountClassName: "text-slate-900" },
  { label: "Managed Hiring / Premium", amount: "₹41,20,000", percent: 28, color: "#1D4ED8", amountClassName: "text-[#1D4ED8]" },
  { label: "Internship Program", amount: "₹28,40,000", percent: 19, color: "#3B82F6", amountClassName: "text-[#2563EB]" },
  { label: "Paid Job Posting", amount: "₹19,85,400", percent: 13, color: "#059669", amountClassName: "text-[#047857]" },
  { label: "Career Support", amount: "₹10,60,000", percent: 7, color: "#D97706", amountClassName: "text-[#D97706]" },
];

function OverviewAndRevenueSection() {
  const [modelMonth, setModelMonth] = useState("2026-12");
  const [modelDate, setModelDate] = useState("");

  const isFiltered = modelMonth !== "2026-12" || modelDate !== "";

  const periodLabel = useMemo(() => {
    if (modelDate) return `Date: ${modelDate}`;
    const labels = {
      ALL_MONTHS: "All Months",
      "2026-12": "December 2026",
      "2026-11": "November 2026",
      "2026-10": "October 2026",
    };
    return labels[modelMonth] ?? "December 2026";
  }, [modelMonth, modelDate]);

  const handleModelMonthChange = (value) => {
    setModelMonth(value);
    setModelDate("");
  };

  const handleModelDateChange = (value) => {
    setModelDate(value);
    if (value) setModelMonth("ALL_MONTHS");
  };

  const resetModelOverviewFilter = () => {
    setModelMonth("2026-12");
    setModelDate("");
  };

  const filteredModels = useMemo(() => {
    const models = MODEL_WISE_BUSINESS_CARDS ?? [];
    if (modelMonth === "ALL_MONTHS" && !modelDate) {
      return models;
    }
    return models.filter((model) => {
      if (modelDate && model.date) return model.date === modelDate;
      if (modelMonth !== "ALL_MONTHS" && model.month) return model.month === modelMonth;
      return true;
    });
  }, [modelMonth, modelDate]);

  return (
    <>
      {/* 01. Platform Overview */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              01. Platform Overview
            </h2>
            <p className="text-xs font-normal text-slate-500 mt-0.5">
              Overall HireShala platform statistics across students, recruiters, active listings, and internal teams
            </p>
          </div>
          <span className="text-[11px] font-normal text-slate-500 shrink-0">
            All platform modules
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {PLATFORM_OVERVIEW_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>
      </section>
      

      {/* Model-wise Business Overview */}
      <section id="sec-models" className="space-y-5">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                02. Model-wise Business Overview
              </h2>
              <span
                id="modelPeriodBadge"
                className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-blue-200 text-[#1D4ED8] text-[11px] font-bold"
              >
                {periodLabel}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Usage, customer activity and collected revenue across six business models
            </p>
          </div>

          <div className="flex flex-col xl:items-end gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <select
                id="modelMonthSelect"
                value={modelMonth}
                onChange={(e) => handleModelMonthChange(e.target.value)}
                aria-label="Filter Model-wise Overview by Month"
                className="ui-select px-3.5 py-1.5 pr-8 text-xs font-semibold bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#1D4ED8] cursor-pointer"
              >
                <option value="ALL_MONTHS">All Months</option>
                <option value="2026-12">December 2026</option>
                <option value="2026-11">November 2026</option>
                <option value="2026-10">October 2026</option>
              </select>

              <input
                type="date"
                id="modelDateInput"
                value={modelDate}
                onChange={(e) => handleModelDateChange(e.target.value)}
                aria-label="Filter Model-wise Overview by Specific Date"
                className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#1D4ED8]"
              />

              {isFiltered && (
                <button
                  type="button"
                  id="resetModelBtn"
                  onClick={resetModelOverviewFilter}
                  className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <span className="text-[11px] text-slate-500">
              Revenue includes successful / collected payments
            </span>
          </div>
        </div>

        <div
          id="modelCardsGrid"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch"
        >
          {filteredModels.map((card) => (
            <BusinessModelCard key={card.id} card={card} />
          ))}
        </div>
      </section>
{/* Revenue & Payment Analysis */}
      <section id="sec-revenue" className="space-y-4 min-w-0">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            03.Revenue &amp; Payment Analysis
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Successful payments, monthly revenue growth bar graph, and service-wise revenue breakdown
          </p>
        </div>

        {/* 4-Column KPI Row — Compact Platform Overview Scale */}
        <SimpleKpiGrid
  items={REVENUE_ANALYSIS_KPIS}
  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 min-w-0"
/>

        {/* Monthly Revenue Growth (7 cols) + Service Revenue Breakdown (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 min-w-0">
          <div className="lg:col-span-7 min-w-0">
            <DashboardCard
              title="Monthly Revenue Growth"
              subtitle="Collected revenue trajectory (Jul – Dec 2026)"
              action={
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1D4ED8] text-[10.5px] font-bold shrink-0">
                  INR (Lakhs)
                </span>
              }
              className="flex flex-col justify-between h-full min-w-0"
            >
              <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-4 sm:p-5 min-w-0">
                <div className="grid grid-cols-6 gap-2 sm:gap-3 items-end h-52 border-b border-slate-200/80 pb-2">
                  {REVENUE_GROWTH_BARS.map((bar) => {
                    const heightPct = Math.max(10, Math.round((bar.amountLakhs / 24) * 100));
                    return (
                      <div
                        key={bar.month}
                        className="flex flex-col items-center justify-end h-full min-w-0"
                      >
                        <span
                          className={`text-[10px] font-bold mb-1.5 tabular-nums truncate max-w-full ${bar.valueClassName}`}
                        >
                          {bar.label}
                        </span>
                        <div className="w-full max-w-[38px] h-36 flex items-end justify-center">
                          <div
                            className="w-full rounded-t-md transition-all duration-300"
                            style={{
                              height: `${heightPct}%`,
                              backgroundColor: bar.color,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-6 gap-2 sm:gap-3 pt-2 text-center">
                  {REVENUE_GROWTH_BARS.map((bar) => (
                    <span
                      key={bar.month}
                      className="text-[11px] font-medium text-slate-500"
                    >
                      {bar.month}
                    </span>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <DashboardCard
              title="Service Revenue Breakdown"
              subtitle="Revenue contribution by each service model"
              className="flex flex-col justify-between h-full min-w-0"
            >
              {(() => {
                const r = 50;
                const stroke = 16;
                const circ = 2 * Math.PI * r;
                const segments = SERVICE_REVENUE_ITEMS.reduce((acc, item) => {
                  const prevPercent = acc.length > 0 ? acc[acc.length - 1].nextPercent : 0;
                  const dash = (item.percent / 100) * circ;
                  const rotateDeg = -90 + (prevPercent / 100) * 360;
                  acc.push({
                    ...item,
                    dash,
                    gap: circ - dash,
                    rotateDeg,
                    nextPercent: prevPercent + item.percent,
                  });
                  return acc;
                }, []);

                return (
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-auto py-1 min-w-0">
                    <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                      <svg
                        viewBox="0 0 140 140"
                        className="w-full h-full"
                        role="img"
                        aria-label="Service revenue breakdown chart"
                      >
                        {segments.map((seg) => (
                          <circle
                            key={seg.label}
                            cx="70"
                            cy="70"
                            r={r}
                            fill="none"
                            stroke={seg.color}
                            strokeWidth={stroke}
                            strokeDasharray={`${seg.dash} ${seg.gap}`}
                            transform={`rotate(${seg.rotateDeg} 70 70)`}
                          />
                        ))}
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-1">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                          SERVICES
                        </span>
                        <span className="text-xs font-extrabold text-slate-900 mt-0.5">
                          5 Models
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 w-full min-w-0 space-y-2 text-[9px]">
                      {segments.map((seg) => (
                        <div
                          key={seg.label}
                          className="flex items-center justify-between gap-2 min-w-0"
                        >
                          <span className="inline-flex items-center gap-2 text-slate-700 min-w-0 flex-1">
                            <span
                              className="w-2.5 h-2.5 rounded-xs shrink-0"
                              style={{ backgroundColor: seg.color }}
                            />
                            <span className="font-medium break-words">{seg.label}</span>
                          </span>
                          <span
                            className={`font-bold tabular-nums shrink-0 whitespace-nowrap ${seg.amountClassName}`}
                          >
                            {seg.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </DashboardCard>
          </div>
        </div>
      </section>
    </>
  );
}

export default memo(OverviewAndRevenueSection);
