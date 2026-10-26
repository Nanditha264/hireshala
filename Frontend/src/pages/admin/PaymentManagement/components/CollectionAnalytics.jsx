import React, { useState, useMemo } from "react";
import {
  mockTransactions,
  serviceFilters,
  computeTrendData,
  computeRevenueByService,
  computeSummaryCards,
  formatCurrency,
} from "../data/mockPaymentData";

const CollectionAnalytics = ({
  selectedService: propService = "All",
  onServiceChange,
}) => {
  const [localService, setLocalService] = useState("All");
  const selectedService = onServiceChange ? propService : localService;
  const setSelectedService = onServiceChange || setLocalService;
  const [timeFilter, setTimeFilter] = useState("This month");
  const [revenueTimeFilter, setRevenueTimeFilter] = useState("Yearly");

  // 1. Dynamic Trend Data for Collection Trend Graph
  const trendData = useMemo(() => {
    return computeTrendData(mockTransactions, timeFilter, selectedService);
  }, [timeFilter, selectedService]);

  // Dynamic scale ceiling for the chart
  const maxTrendAmount = useMemo(() => {
    const maxVal = Math.max(...trendData.map((d) => d.amount), 0);
    if (maxVal <= 0) return 50000;
    const order = Math.pow(10, Math.floor(Math.log10(maxVal)));
    const rounded = Math.ceil(maxVal / order) * order;
    return Math.max(rounded, 10000);
  }, [trendData]);

  // Dynamic Y-axis 5 ticks
  const yAxisTicks = useMemo(() => {
    const step = maxTrendAmount / 4;
    return [
      formatCurrency(maxTrendAmount),
      formatCurrency(Math.round(step * 3)),
      formatCurrency(Math.round(step * 2)),
      formatCurrency(Math.round(step * 1)),
      "0",
    ];
  }, [maxTrendAmount]);

  // 2. Dynamic Revenue by Service breakdown
  const dynamicRevenueList = useMemo(() => {
    return computeRevenueByService(mockTransactions, revenueTimeFilter);
  }, [revenueTimeFilter]);

  const totalCollectedPeriod = useMemo(() => {
    const sum = dynamicRevenueList.reduce(
      (acc, s) => acc + (s.totalCollected || 0),
      0
    );
    return formatCurrency(sum);
  }, [dynamicRevenueList]);

  // 3. Dynamic Bottom 3 Summary Cards
  const summaryCards = useMemo(() => {
    return computeSummaryCards(mockTransactions);
  }, []);

  // SVG Donut calculation
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let runningPercent = 0;
  const donutSlices = dynamicRevenueList.map((slice) => {
    const offset = -((runningPercent / 100) * circumference);
    runningPercent += slice.percentage;
    return {
      ...slice,
      strokeDasharray: `${(slice.percentage / 100) * circumference} ${circumference}`,
      strokeDashoffset: offset,
    };
  });

  const isYearly = timeFilter.toLowerCase().includes("year");
  const isMonth = timeFilter.toLowerCase().includes("month");

  return (
    <div className="space-y-6 pt-2 font-['Inter',sans-serif]">
      {/* Section Header */}
      <div>
        <h2 className="text-base sm:text-lg font-medium text-slate-700">
          Collection Analytics
        </h2>
        <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
          Explore revenue trends by service and time period.
        </p>
      </div>

      {/* ROW 1: Visual Charts (Collection Trend Bar Chart & Revenue Donut Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Collection Trend (Left Card, 7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/70 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5">
              <div>
                <h3 className="text-sm sm:text-base font-medium text-slate-700">
                  Collection Trend
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
                  {selectedService} •{" "}
                  {timeFilter.toLowerCase().includes("month")
                    ? "This month"
                    : timeFilter.toLowerCase().includes("year")
                      ? "Year 2026"
                      : "Last 7 days"}{" "}
                  • successful collections
                </p>
              </div>

              {/* Time filter buttons */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/70 text-[11px] self-start sm:self-auto">
                {[
                  { id: "7 last days", label: "7 last days" },
                  { id: "This month", label: "Month" },
                  { id: "Yearly", label: "Year" },
                ].map((t) => {
                  const isActive =
                    (t.id === "7 last days" && (timeFilter === "7 last days" || timeFilter === "Daily")) ||
                    (t.id === "This month" && timeFilter.toLowerCase().includes("month")) ||
                    (t.id === "Yearly" && timeFilter.toLowerCase().includes("year"));

                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTimeFilter(t.id)}
                      className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                        isActive
                          ? "bg-white text-blue-600 shadow-2xs font-medium"
                          : "text-slate-500 hover:text-slate-700 font-normal"
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Service filter pill tags */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-hide mb-5">
              {serviceFilters.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedService(s)}
                  className={`px-2.5 py-0.5 rounded-lg text-[11px] font-normal transition-all whitespace-nowrap cursor-pointer ${
                    selectedService === s
                      ? "bg-blue-600 text-white shadow-2xs font-medium"
                      : "bg-slate-100 text-slate-500 hover:bg-slate-200/70"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 text-[11px] text-slate-400 mb-2 font-normal">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#2563EB]" />
                Collection (₹)
              </span>
            </div>

            {/* Dynamic Bar Chart with Explicit Pixel Heights */}
            <div className="relative h-60 pt-4 pb-5">
              {/* Y-Axis lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[9px] text-slate-400 pb-5 pr-1 font-normal">
                {yAxisTicks.map((tick, i) => (
                  <div
                    key={i}
                    className={`flex items-center w-full border-b ${
                      i === 4 ? "border-slate-300" : "border-slate-100"
                    } pb-0.5`}
                  >
                    <span className="w-12 text-left shrink-0">{tick}</span>
                  </div>
                ))}
              </div>

              {/* Dynamic Bars Container */}
              <div className="h-full flex items-end justify-around pl-14 pr-2 pb-1 relative z-10">
                {trendData.map((item) => {
                  const maxBarHeightPx = 155;
                  const barHeightPx =
                    maxTrendAmount > 0
                      ? Math.round((item.amount / maxTrendAmount) * maxBarHeightPx)
                      : 0;

                  return (
                    <div
                      key={item.dayLabel}
                      className="h-full flex flex-col justify-end items-center group relative cursor-pointer"
                    >
                      {/* Tooltip on Hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-150 absolute -top-11 bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded-md shadow-lg pointer-events-none whitespace-nowrap z-30 font-normal">
                        <div className="font-medium text-blue-200">
                          {item.date || item.dayLabel}
                        </div>
                        <div>
                          Collection:{" "}
                          <span className="font-medium text-white">
                            {item.formatted}
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-300">
                          {item.count} successful transactions
                        </div>
                      </div>

                      {/* Bar Graphic with explicit PIXEL HEIGHT and solid/gradient background */}
                      <div
                        style={{
                          height: `${item.amount > 0 ? Math.max(12, barHeightPx) : 4}px`,
                          width: isYearly ? "18px" : isMonth ? "44px" : "36px",
                          background:
                            item.amount > 0
                              ? "linear-gradient(180deg, #3B82F6 0%, #1D4ED8 100%)"
                              : "#E2E8F0",
                        }}
                        className="rounded-t-md transition-all duration-300 group-hover:brightness-110 shadow-xs shrink-0"
                      />

                      {/* X-Axis Label */}
                      <span className="text-slate-500 font-normal mt-1.5 whitespace-nowrap text-[10px]">
                        {item.dayLabel}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="text-[10px] text-slate-400 mt-4 pt-2.5 border-t border-slate-100 font-normal">
            Dynamic analytics computed live across confirmed transactions.
          </p>
        </div>

        {/* Revenue by Service Donut Card (Right Card, 5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/70 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
              <div>
                <h3 className="text-sm sm:text-base font-medium text-slate-700">
                  Revenue by Service
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
                  Share of successful collections ({revenueTimeFilter})
                </p>
              </div>

              {/* Filter buttons: Today, this week, this month, this yearly */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/70 text-[11px] self-start sm:self-auto">
                {[
                  { id: "Today", label: "Today" },
                  { id: "This week", label: "This week" },
                  { id: "This month", label: "This month" },
                  { id: "Yearly", label: "This yearly" },
                ].map((tab) => {
                  const isActive =
                    revenueTimeFilter.toLowerCase() === tab.id.toLowerCase() ||
                    (tab.id === "Yearly" && revenueTimeFilter.toLowerCase().includes("year"));
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setRevenueTimeFilter(tab.id)}
                      className={`px-2 py-0.5 rounded-md transition-all cursor-pointer ${
                        isActive
                          ? "bg-white text-blue-600 shadow-2xs font-medium"
                          : "text-slate-500 hover:text-slate-700 font-normal"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Donut and Legend Display */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 py-4">
              {/* SVG Donut */}
              <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
                <svg
                  className="w-full h-full -rotate-90 transform"
                  viewBox="0 0 160 160"
                >
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    stroke="#F1F5F9"
                    strokeWidth="18"
                    fill="transparent"
                  />
                  {donutSlices.map((slice, i) => {
                    if (slice.percentage <= 0) return null;

                    return (
                      <circle
                        key={i}
                        cx="80"
                        cy="80"
                        r={radius}
                        stroke={slice.color}
                        strokeWidth="18"
                        strokeDasharray={slice.strokeDasharray}
                        strokeDashoffset={slice.strokeDashoffset}
                        fill="transparent"
                        className="transition-all duration-500"
                      />
                    );
                  })}
                </svg>

                {/* Center Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-sm sm:text-base font-medium text-slate-700 tracking-tight">
                    {totalCollectedPeriod}
                  </span>
                  <span className="text-[9px] text-slate-400 font-normal">
                    Total collected
                  </span>
                </div>
              </div>

              {/* Legend List */}
              <div className="space-y-2 text-[11px] w-full sm:w-auto font-normal">
                {dynamicRevenueList.map((item) => (
                  <div key={item.service} className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-slate-500 font-normal whitespace-nowrap">
                      {item.service}
                    </span>
                    <span className="font-medium text-slate-600 ml-auto pl-2">
                      {item.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-normal">
            <span>{revenueTimeFilter} distribution</span>
            <span>Successful payments only</span>
          </div>
        </div>
      </div>

      {/* ROW 2: Detailed Summaries (Transaction Summary Table & Revenue by Service Breakdown) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Dynamic Transaction Summary Table (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/70 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-2.5 mb-3.5">
              <span className="text-[10px] font-normal text-slate-400 uppercase tracking-wider block">
                {selectedService} •{" "}
                {timeFilter.toLowerCase().includes("month")
                  ? "This month"
                  : timeFilter.toLowerCase().includes("year")
                    ? "Year 2026"
                    : "Last 7 days"}{" "}
                • successful collections
              </span>
              <h3 className="text-sm sm:text-base font-medium text-slate-700 mt-0.5">
                {timeFilter.toLowerCase().includes("month")
                  ? "This month Transaction Summary"
                  : timeFilter.toLowerCase().includes("year")
                    ? "Yearly Transaction Summary"
                    : "7 Last Days Transaction Summary"}
              </h3>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-100 max-h-[380px] overflow-y-auto">
              <table className="w-full text-left text-[11px] border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200/70 text-slate-500 font-medium sticky top-0 bg-slate-50 z-10">
                    <th className="py-2 px-2.5">Date / Period</th>
                    <th className="py-2 px-2.5 text-center">Successful Txns</th>
                    <th className="py-2 px-2.5 text-right">Collection</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-normal text-slate-600">
                  {[...trendData].reverse().map((row) => (
                    <tr
                      key={row.date || row.dayLabel}
                      className="hover:bg-slate-50/50"
                    >
                      <td className="py-2 px-2.5 text-slate-700 font-normal whitespace-nowrap">
                        {row.date || row.dayLabel}
                      </td>
                      <td className="py-2 px-2.5 text-center text-slate-500 font-normal">{row.count}</td>
                      <td className="py-2 px-2.5 text-right font-medium text-slate-700 whitespace-nowrap">
                        {row.formatted}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Revenue by Service Breakdown & Table (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/70 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-2.5 mb-3.5">
              <div>
                <h3 className="text-sm sm:text-base font-medium text-slate-700">
                  Revenue by Service
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
                  Track each service by day, month or year.
                </p>
              </div>

              {/* Time Range Filter: Today, this week, this month, this yearly */}
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/70 text-[11px] self-start sm:self-auto">
                {[
                  { id: "Today", label: "Today" },
                  { id: "This week", label: "This week" },
                  { id: "This month", label: "This month" },
                  { id: "Yearly", label: "This yearly" },
                ].map((rtf) => {
                  const isActive =
                    revenueTimeFilter.toLowerCase() === rtf.id.toLowerCase() ||
                    (rtf.id === "Yearly" && revenueTimeFilter.toLowerCase().includes("year"));
                  return (
                    <button
                      key={rtf.id}
                      type="button"
                      onClick={() => setRevenueTimeFilter(rtf.id)}
                      className={`px-2 py-0.5 rounded-md transition-all cursor-pointer ${
                        isActive
                          ? "bg-white text-blue-600 font-medium shadow-2xs"
                          : "text-slate-500 hover:text-slate-700 font-normal"
                      }`}
                    >
                      {rtf.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Visual Progress Bars Breakdown List */}
            <div className="space-y-3 mb-4">
              {dynamicRevenueList.map((item) => (
                <div
                  key={item.service}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-2.5 items-center"
                >
                  <div className="md:col-span-4">
                    <span className="text-xs font-normal text-slate-700 block truncate">
                      {item.service}
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {item.successfulPayments} successful payments
                    </span>
                  </div>

                  <div className="md:col-span-5">
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        style={{
                          width: `${item.percentage}%`,
                          backgroundColor: item.color || "#2563EB",
                        }}
                        className="h-full rounded-full transition-all duration-500"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-3 text-left md:text-right">
                    <span className="text-[11px] font-medium text-slate-700 block">
                      {item.formattedCollected}
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {item.percentage}% of total
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2.5 mt-2 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-100 font-normal">
            <span>{revenueTimeFilter} totals</span>
            <span>Successful payments only</span>
          </div>
        </div>
      </div>

      {/* ROW 3: Bottom 3 Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs p-3.5 sm:p-4">
          <span className="text-[10px] font-normal text-slate-400 uppercase tracking-wider block">
            AVERAGE SUCCESSFUL PAYMENT
          </span>
          <span className="text-base sm:text-lg font-medium text-slate-700 mt-1 block">
            {summaryCards.averageSuccessfulPayment}
          </span>
          <span className="text-[11px] text-slate-400 font-normal mt-0.5 block">
            {summaryCards.averageSubtext}
          </span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs p-3.5 sm:p-4">
          <span className="text-[10px] font-normal text-slate-400 uppercase tracking-wider block">
            HIGHEST-COLLECTING SERVICE
          </span>
          <span className="text-sm sm:text-base font-medium text-slate-700 mt-1 block truncate">
            {summaryCards.highestCollectingService}
          </span>
          <span className="text-[11px] text-slate-400 font-normal mt-0.5 block">
            {summaryCards.highestCollectingSubtext}
          </span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs p-3.5 sm:p-4">
          <span className="text-[10px] font-normal text-slate-400 uppercase tracking-wider block">
            LARGEST SINGLE PAYMENT
          </span>
          <span className="text-base sm:text-lg font-medium text-slate-700 mt-1 block">
            {summaryCards.largestSinglePayment}
          </span>
          <span className="text-[11px] text-slate-400 font-normal mt-0.5 block">
            {summaryCards.largestPaymentSubtext}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CollectionAnalytics;
