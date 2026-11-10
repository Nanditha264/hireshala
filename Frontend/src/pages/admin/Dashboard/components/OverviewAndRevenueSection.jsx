import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Award } from "lucide-react";
import {
  SectionHeader,
  KpiCard,
  ProgressBar,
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

function RevenueGrowthChart() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const width = 560;
  const height = 190;
  const padX = 28;
  const padTop = 16;
  const padBottom = 28;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;
  const maxVal = 160;

  const getCoords = (seriesKey) =>
    REVENUE_GROWTH_SERIES.map((item, idx) => {
      const x = padX + (idx / (REVENUE_GROWTH_SERIES.length - 1)) * plotW;
      const y = padTop + plotH - (item[seriesKey] / maxVal) * plotH;
      return { x, y, value: item[seriesKey], month: item.month };
    });

  const currentPts = useMemo(() => getCoords("current"), []);
  const previousPts = useMemo(() => getCoords("previous"), []);

  const toPath = (pts) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

  const areaPath = `${toPath(currentPts)} L ${currentPts[currentPts.length - 1].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${currentPts[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between h-full">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-slate-900">Revenue Growth</h3>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Illustrative monthly revenue · ₹ thousands
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 select-none">
          <defs>
            <linearGradient id="revGrowthGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D63ED" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1D63ED" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((ratio, idx) => {
            const y = padTop + plotH * (1 - ratio);
            return (
              <line
                key={idx}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="#F1F5F9"
                strokeWidth="1"
              />
            );
          })}

          <line
            x1={padX}
            y1={padTop + plotH}
            x2={width - padX}
            y2={padTop + plotH}
            stroke="#E2E8F0"
            strokeWidth="1"
          />

          <path d={areaPath} fill="url(#revGrowthGrad)" />
          <path
            d={toPath(previousPts)}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <path
            d={toPath(currentPts)}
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
                  y={height - 6}
                  textAnchor="middle"
                  className="fill-slate-400 text-[11px]"
                >
                  {pt.month}
                </text>

                {isHovered && (
                  <line
                    x1={pt.x}
                    y1={padTop}
                    x2={pt.x}
                    y2={padTop + plotH}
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
                  <g transform={`translate(${Math.min(Math.max(pt.x - 42, 4), width - 92)}, ${Math.max(pt.y - 40, 2)})`}>
                    <rect width="84" height="30" rx="6" fill="#0F172A" />
                    <text x="42" y="13" textAnchor="middle" fill="#94A3B8" fontSize="9">
                      {pt.month}: Prev ₹{prev.value}k
                    </text>
                    <text x="42" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
                      Curr ₹{pt.value}k
                    </text>
                  </g>
                )}

                <rect
                  x={pt.x - plotW / 12}
                  y={padTop}
                  width={plotW / 6}
                  height={plotH + 24}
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
    </div>
  );
}

function ServiceRevenueDonut() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const radius = 54;
  const strokeWidth = 18;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;
  const segments = SERVICE_DONUT_SLICES.map((slice) => {
    const startPercent = cumulativePercent;
    cumulativePercent += slice.percent;
    const dashLength = (slice.percent / 100) * circumference;
    const gapLength = circumference - dashLength;
    const rotateDeg = -90 + (startPercent / 100) * 360;
    return { ...slice, dashLength, gapLength, rotateDeg };
  });

  const activeSlice = hoveredIdx !== null ? segments[hoveredIdx] : null;

  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between h-full">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-slate-900">Service-wise Revenue</h3>
        <p className="text-[11px] text-slate-400 mt-0.5">
          Revenue distribution · Demo figures
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 my-auto py-2">
        <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 140 140" className="w-full h-full">
            {segments.map((seg, idx) => (
              <circle
                key={seg.label}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={hoveredIdx === idx ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={`${seg.dashLength} ${seg.gapLength}`}
                transform={`rotate(${seg.rotateDeg} 70 70)`}
                className="transition-all duration-200 cursor-pointer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            ))}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-2">
            <span className="text-base font-bold text-slate-900 leading-tight">
              {activeSlice ? `${activeSlice.percent}%` : "₹8.45L"}
            </span>
            <span className="text-[10px] text-slate-400 mt-0.5 leading-tight max-w-[74px] truncate">
              {activeSlice ? activeSlice.label : "Total revenue"}
            </span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5">
          {segments.map((seg, idx) => (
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
    </div>
  );
}

export default function OverviewAndRevenueSection() {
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

        {/* Service Revenue Breakdown Table */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Service Revenue Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Service</th>
                  <th className="py-2.5 px-4">Successful Payments</th>
                  <th className="py-2.5 px-4">Revenue</th>
                  <th className="py-2.5 pl-4 text-right sm:text-left">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {SERVICE_REVENUE_BREAKDOWN.map((row) => (
                  <tr key={row.service} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-800">{row.service}</td>
                    <td className="py-3 px-4 text-slate-600">{row.payments}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{row.revenue}</td>
                    <td className="py-3 pl-4 text-slate-600 text-right sm:text-left">{row.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            Demo breakdown. Connect to Payment Management for reconciled totals. Do not add failed or refunded transactions to successful revenue.
          </p>
        </div>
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
          {/* HR Team Monthly Target */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">HR Team Monthly Target</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                November 2026 · Illustrative data
              </p>

              <div className="flex items-center justify-between text-xs font-semibold mt-5 mb-2">
                <span className="text-slate-700">326 / 370 Applications</span>
                <span className="text-blue-600">88%</span>
              </div>
              <ProgressBar percent={88} color="#1D63ED" height="h-2.5" />
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-slate-100">
              <div>
                <div className="text-[11px] text-slate-400">Team Target</div>
                <div className="text-base font-bold text-slate-800 mt-0.5">370</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Achieved</div>
                <div className="text-base font-bold text-emerald-600 mt-0.5">326</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Remaining</div>
                <div className="text-base font-bold text-amber-600 mt-0.5">44</div>
              </div>
            </div>
          </div>

          {/* Interview Status */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900">Interview Status</h3>
            <p className="text-[11px] text-slate-400 mt-0.5 mb-4">Current month</p>

            <div className="space-y-3">
              {INTERVIEW_STATUS_METRICS.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">{item.label}</span>
                    <span
                      className={`font-bold ${
                        item.tone === "emerald"
                          ? "text-emerald-600"
                          : item.tone === "amber"
                          ? "text-amber-600"
                          : "text-slate-800"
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
          </div>
        </div>

        {/* HR Performance Ranking */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">HR Performance Ranking</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Monthly applications and target achievements
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/admin/managed-hiring")}
              className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
            >
              View all HR →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-3">Rank</th>
                  <th className="py-2.5 px-3">HR Employee</th>
                  <th className="py-2.5 px-3">Today</th>
                  <th className="py-2.5 px-3">Monthly Applications</th>
                  <th className="py-2.5 px-3">Interviews Done</th>
                  <th className="py-2.5 px-3">Pending</th>
                  <th className="py-2.5 px-3">Target</th>
                  <th className="py-2.5 pl-3 w-40">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {HR_PERFORMANCE_RANKINGS.map((hr) => {
                  const medalTone =
                    hr.medal === "gold"
                      ? "text-amber-500"
                      : hr.medal === "silver"
                      ? "text-slate-400"
                      : hr.medal === "bronze"
                      ? "text-orange-500"
                      : "";

                  return (
                    <tr key={hr.code} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 pr-3 font-semibold text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          {hr.medal && <Award size={14} className={medalTone} />}
                          <span>{hr.rank}</span>
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-semibold text-slate-800">{hr.name}</div>
                        <div className="text-[10.5px] text-slate-400">{hr.code}</div>
                      </td>
                      <td className="py-3 px-3 text-slate-700 font-medium">{hr.today}</td>
                      <td className="py-3 px-3 text-slate-800 font-semibold">{hr.monthlyApps}</td>
                      <td className="py-3 px-3 text-slate-700">{hr.interviewsDone}</td>
                      <td className="py-3 px-3 text-slate-700">{hr.pending}</td>
                      <td className="py-3 px-3 text-slate-700">{hr.target}</td>
                      <td className="py-3 pl-3">
                        <div className="flex items-center gap-2.5">
                          <span className="text-[11px] font-semibold text-slate-700 w-8 shrink-0">
                            {hr.progress}%
                          </span>
                          <ProgressBar percent={hr.progress} color="#1D63ED" height="h-1.5" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

