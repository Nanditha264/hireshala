import { memo, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Award } from "lucide-react";
import {
  SectionHeader,
  KpiCard,
  ProgressBar,
  DashboardCard,
  DashboardDataTable,
} from "./DashboardPrimitives";
import {
  PLATFORM_OVERVIEW_CARDS,
  REVENUE_KPI_CARDS,
  REVENUE_GROWTH_SERIES,
  SERVICE_DONUT_SLICES,
  SERVICE_REVENUE_BREAKDOWN,
  MANAGED_HIRING_KPI_CARDS,
  INTERVIEW_STATUS_METRICS,
  HR_PERFORMANCE_RANKINGS,
} from "../data/masterDashboardData";

const CHART_WIDTH = 560;
const CHART_HEIGHT = 190;
const PAD_X = 36;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;
const PLOT_W = CHART_WIDTH - PAD_X * 2;
const PLOT_H = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;
const MAX_VAL = 160;

const toChartPoints = (key) =>
  REVENUE_GROWTH_SERIES.map((item, idx) => ({
    x: PAD_X + (idx / (REVENUE_GROWTH_SERIES.length - 1)) * PLOT_W,
    y: PAD_TOP + PLOT_H - (item[key] / MAX_VAL) * PLOT_H,
    value: item[key],
    month: item.month,
  }));

const toPolylinePath = (pts) =>
  pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

const SERVICE_REVENUE_COLUMNS = [
  { key: "service", label: "Service", cellClassName: "font-semibold text-slate-800" },
  { key: "payments", label: "Successful Payments", cellClassName: "text-slate-600" },
  { key: "revenue", label: "Revenue", cellClassName: "font-semibold text-slate-800" },
  {
    key: "share",
    label: "Share",
    headerClassName: "text-right sm:text-left",
    cellClassName: "text-slate-600 text-right sm:text-left",
  },
];

const MEDAL_TONES = {
  gold: "text-amber-500",
  silver: "text-slate-400",
  bronze: "text-orange-500",
};

const HR_RANKING_COLUMNS = [
  {
    key: "rank",
    label: "Rank",
    cellClassName: "font-semibold text-slate-600",
    render: (hr) => (
      <span className="inline-flex items-center gap-1">
        {hr.medal && <Award size={14} className={MEDAL_TONES[hr.medal]} />}
        <span>{hr.rank}</span>
      </span>
    ),
  },
  {
    key: "employee",
    label: "HR Employee",
    render: (hr) => (
      <div>
        <div className="font-semibold text-slate-800">{hr.name}</div>
        <div className="text-[11px] text-slate-400">{hr.code}</div>
      </div>
    ),
  },
  { key: "today", label: "Today", cellClassName: "text-slate-700 font-medium" },
  { key: "monthlyApps", label: "Monthly Applications", cellClassName: "text-slate-800 font-semibold" },
  { key: "interviewsDone", label: "Interviews Done", cellClassName: "text-slate-700" },
  { key: "pending", label: "Pending", cellClassName: "text-slate-700" },
  { key: "target", label: "Target", cellClassName: "text-slate-700" },
  {
    key: "progress",
    label: "Progress",
    headerClassName: "w-40",
    render: (hr) => (
      <div className="flex items-center gap-2.5">
        <span className="text-[11px] font-semibold text-slate-700 w-8 shrink-0">
          {hr.progress}%
        </span>
        <ProgressBar percent={hr.progress} color="#1D63ED" height="h-1.5" />
      </div>
    ),
  },
];

const RevenueGrowthChart = memo(function RevenueGrowthChart() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const { currentPts, previousPts, currentPath, previousPath, areaPath } = useMemo(() => {
    const curr = toChartPoints("current");
    const prev = toChartPoints("previous");
    const currLine = toPolylinePath(curr);
    const prevLine = toPolylinePath(prev);
    const area = `${currLine} L ${curr[curr.length - 1].x.toFixed(1)} ${(PAD_TOP + PLOT_H).toFixed(1)} L ${curr[0].x.toFixed(1)} ${(PAD_TOP + PLOT_H).toFixed(1)} Z`;
    return {
      currentPts: curr,
      previousPts: prev,
      currentPath: currLine,
      previousPath: prevLine,
      areaPath: area,
    };
  }, []);

  return (
    <DashboardCard
      title="Revenue Growth"
      subtitle="Illustrative monthly revenue · ₹ thousands"
      className="flex flex-col justify-between h-full"
    >
      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`} className="w-full h-44 select-none">
          <defs>
            <linearGradient id="revGrowthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D63ED" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1D63ED" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[
            { ratio: 0.25, label: "40k" },
            { ratio: 0.5, label: "80k" },
            { ratio: 0.75, label: "120k" },
            { ratio: 1, label: "160k" },
          ].map(({ ratio, label }) => {
            const y = PAD_TOP + PLOT_H * (1 - ratio);
            return (
              <g key={label}>
                <text x={PAD_X - 6} y={y + 3} textAnchor="end" className="fill-slate-400 text-[10px]">
                  {label}
                </text>
                <line
                  x1={PAD_X}
                  y1={y}
                  x2={CHART_WIDTH - 16}
                  y2={y}
                  stroke="#F1F5F9"
                  strokeWidth="1"
                />
              </g>
            );
          })}

          <line
            x1={PAD_X}
            y1={PAD_TOP + PLOT_H}
            x2={CHART_WIDTH - 16}
            y2={PAD_TOP + PLOT_H}
            stroke="#E2E8F0"
            strokeWidth="1"
          />

          <path d={areaPath} fill="url(#revGrowthGrad)" />
          <path
            d={previousPath}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d={currentPath}
            fill="none"
            stroke="#1D63ED"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {currentPts.map((pt, idx) => {
            const prev = previousPts[idx];
            const isHovered = hoveredIdx === idx;
            return (
              <g key={pt.month}>
                <text
                  x={pt.x}
                  y={CHART_HEIGHT - 6}
                  textAnchor="middle"
                  className="fill-slate-400 text-[11px]"
                >
                  {pt.month}
                </text>

                {isHovered && (
                  <line
                    x1={pt.x}
                    y1={PAD_TOP}
                    x2={pt.x}
                    y2={PAD_TOP + PLOT_H}
                    stroke="#DBEAFE"
                    strokeWidth="1.5"
                  />
                )}

                <circle
                  cx={prev.x}
                  cy={prev.y}
                  r={isHovered ? 4 : 3}
                  fill="#FFFFFF"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 5 : 3.5}
                  fill="#1D63ED"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />

                {isHovered && (
                  <g
                    transform={`translate(${Math.min(
                      Math.max(pt.x - 44, PAD_X),
                      CHART_WIDTH - 102
                    )}, ${Math.max(pt.y - 42, 2)})`}
                  >
                    <rect width="88" height="32" rx="6" fill="#0F172A" />
                    <text x="44" y="13" textAnchor="middle" fill="#94A3B8" fontSize="9.5">
                      {pt.month}: Prev ₹{prev.value}k
                    </text>
                    <text x="44" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600">
                      Curr ₹{pt.value}k
                    </text>
                  </g>
                )}

                <rect
                  x={pt.x - PLOT_W / 12}
                  y={PAD_TOP}
                  width={PLOT_W / 6}
                  height={PLOT_H + 24}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center gap-5 pt-2 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full border-2 border-slate-400 inline-block" />
          Previous period
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#1D63ED] inline-block" />
          Current period
        </span>
      </div>
    </DashboardCard>
  );
});

const DONUT_RADIUS = 54;
const DONUT_STROKE = 18;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;

const DONUT_SEGMENTS = SERVICE_DONUT_SLICES.reduce((acc, slice) => {
  const startPercent = acc.reduce((sum, item) => sum + item.percent, 0);
  const dashLength = (slice.percent / 100) * DONUT_CIRCUMFERENCE;
  acc.push({
    ...slice,
    dashLength,
    gapLength: DONUT_CIRCUMFERENCE - dashLength,
    rotateDeg: -90 + (startPercent / 100) * 360,
  });
  return acc;
}, []);

const ServiceRevenueDonut = memo(function ServiceRevenueDonut() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const activeSlice = hoveredIdx !== null ? DONUT_SEGMENTS[hoveredIdx] : null;

  return (
    <DashboardCard
      title="Service-wise Revenue"
      subtitle="Revenue distribution · Demo figures"
      className="flex flex-col justify-between h-full"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 my-auto py-2">
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 140 140" className="w-full h-full">
            {DONUT_SEGMENTS.map((seg, idx) => (
              <circle
                key={seg.label}
                cx="70"
                cy="70"
                r={DONUT_RADIUS}
                fill="none"
                stroke={seg.color}
                strokeWidth={hoveredIdx === idx ? DONUT_STROKE + 3 : DONUT_STROKE}
                strokeDasharray={`${seg.dashLength} ${seg.gapLength}`}
                transform={`rotate(${seg.rotateDeg} 70 70)`}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-2">
            <span className="text-sm font-semibold text-slate-700 leading-tight">
              {activeSlice ? `${activeSlice.percent}%` : "₹8.45L"}
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5 leading-tight max-w-[74px] truncate">
              {activeSlice ? activeSlice.label : "Total revenue"}
            </span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5">
          {DONUT_SEGMENTS.map((seg, idx) => (
            <div
              key={seg.label}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`flex items-center justify-between text-xs px-2 py-1 rounded-md transition-colors cursor-pointer ${
                hoveredIdx === idx ? "bg-slate-50" : ""
              }`}
            >
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: seg.color }}
                />
                <span>{seg.label}</span>
              </span>
              <span className="font-semibold text-slate-800">{seg.percent}%</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
});

function OverviewAndRevenueSection() {
  const navigate = useNavigate();

  return (
    <>
      {/* 01. Platform Overview */}
      <section className="space-y-4">
        <SectionHeader
          title="01. Platform Overview"
          subtitle="Overall HireShala platform statistics"
          rightText="All platform modules"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLATFORM_OVERVIEW_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>
      </section>

      {/* 02. Revenue & Payment Analytics */}
      <section className="space-y-4">
        <SectionHeader
          title="02. Revenue & Payment Analytics"
          subtitle="Successful payments and service-wise business revenue"
          rightText="Successful payments only"
          rightTone="emerald"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {REVENUE_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7">
            <RevenueGrowthChart />
          </div>
          <div className="lg:col-span-5">
            <ServiceRevenueDonut />
          </div>
        </div>

        <DashboardCard
          title="Service Revenue Breakdown"
          footnote="Demo breakdown. Connect to Payment Management for reconciled totals. Do not add failed or refunded transactions to successful revenue."
        >
          <DashboardDataTable
            columns={SERVICE_REVENUE_COLUMNS}
            rows={SERVICE_REVENUE_BREAKDOWN}
            rowKey={(row) => row.service}
          />
        </DashboardCard>
      </section>

      {/* 03. Managed Hiring Performance */}
      <section className="space-y-4">
        <SectionHeader
          title="03. Managed Hiring Performance"
          subtitle="Paid applications, HR team productivity and interview operations"
          rightText="HR & Manager Operations"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MANAGED_HIRING_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DashboardCard
            title="HR Team Monthly Target"
            subtitle="November 2026 · Illustrative data"
            className="flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold mt-2 mb-2">
                <span className="text-slate-700">326 / 370 Applications</span>
                <span className="text-blue-600">88%</span>
              </div>
              <ProgressBar percent={88} color="#1D63ED" height="h-2.5" />
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-slate-100">
              <div>
                <div className="text-[11px] text-slate-400">Team Target</div>
                <div className="text-sm font-semibold text-slate-700 mt-0.5">370</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Achieved</div>
                <div className="text-sm font-semibold text-emerald-600 mt-0.5">326</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Remaining</div>
                <div className="text-sm font-semibold text-amber-600 mt-0.5">44</div>
              </div>
            </div>
          </DashboardCard>

          <DashboardCard title="Interview Status" subtitle="Current month">
            <div className="space-y-3">
              {INTERVIEW_STATUS_METRICS.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="text-slate-600">{item.label}</span>
                    <span
                      className={`font-semibold ${
                        item.tone === "emerald"
                          ? "text-emerald-600"
                          : item.tone === "amber"
                          ? "text-amber-600"
                          : "text-slate-700"
                      }`}
                    >
                      {item.value}
                    </span>
                  </div>
                  {typeof item.barPercent === "number" && (
                    <ProgressBar percent={item.barPercent} color={item.barColor} height="h-1.5" />
                  )}
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        <DashboardCard
          title="HR Performance Ranking"
          subtitle="Monthly applications and target achievements"
          action={
            <button
              type="button"
              onClick={() => navigate("/admin/premium-jobs-hr-recruiter")}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline cursor-pointer shrink-0"
            >
              View all HR →
            </button>
          }
        >
          <DashboardDataTable
            columns={HR_RANKING_COLUMNS}
            rows={HR_PERFORMANCE_RANKINGS}
            rowKey={(hr) => hr.code}
            minWidthClass="min-w-[680px]"
          />
        </DashboardCard>
      </section>
    </>
  );
}

export default memo(OverviewAndRevenueSection);
