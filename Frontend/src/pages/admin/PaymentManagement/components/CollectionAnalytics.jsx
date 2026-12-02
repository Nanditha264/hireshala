import { useState, useMemo, useEffect } from "react";
import { getPaymentAnalytics } from "../../../../services/admin/payment-management";
import {
  SERVICE_FILTERS,
  formatCurrency,
  formatDayMonth,
} from "../data/paymentHelpers";

const DEFAULT_REVENUE_SERVICES = [
  { service: "Corporate Launchpad", successfulPayments: 0, totalCollected: 0, formattedCollected: "₹0", percentage: 0, color: "#2563EB" },
  { service: "Internship Program", successfulPayments: 0, totalCollected: 0, formattedCollected: "₹0", percentage: 0, color: "#10B981" },
  { service: "Premium Opportunities", successfulPayments: 0, totalCollected: 0, formattedCollected: "₹0", percentage: 0, color: "#8B5CF6" },
  { service: "Recruiter Job Post", successfulPayments: 0, totalCollected: 0, formattedCollected: "₹0", percentage: 0, color: "#F59E0B" },
  { service: "Career Support", successfulPayments: 0, totalCollected: 0, formattedCollected: "₹0", percentage: 0, color: "#06B6D4" },
];

const CollectionAnalytics = ({
  selectedService: propService = "All",
  onServiceChange,
  refreshKey = 0,
}) => {
  const [localService, setLocalService] = useState("All");
  const selectedService = onServiceChange ? propService : localService;
  const setSelectedService = onServiceChange || setLocalService;
  const [timeFilter, setTimeFilter] = useState("Week");
  const [revenueTimeFilter, setRevenueTimeFilter] = useState("Yearly");

  const requestKey = `${timeFilter}|${revenueTimeFilter}|${selectedService}|${refreshKey}`;
  const [analyticsState, setAnalyticsState] = useState({
    key: "",
    trends: [],
    revenueByService: DEFAULT_REVENUE_SERVICES,
  });

  useEffect(() => {
    let active = true;
    const run = async () => {
      const res = await getPaymentAnalytics({
        trendPeriod: timeFilter,
        revenuePeriod: revenueTimeFilter,
        service: selectedService,
      });
      if (!active) return;
      const data = res?.data?.data;
      setAnalyticsState({
        key: requestKey,
        trends: res?.success && Array.isArray(data?.trends) ? data.trends : [],
        revenueByService:
          res?.success && Array.isArray(data?.revenueByService) && data.revenueByService.length > 0
            ? data.revenueByService
            : DEFAULT_REVENUE_SERVICES,
      });
    };

    void run();

    return () => {
      active = false;
    };
  }, [timeFilter, revenueTimeFilter, selectedService, refreshKey, requestKey]);

  const isLoading = analyticsState.key !== requestKey;
  const { trends: trendData, revenueByService } = analyticsState;

  const dynamicDateLabels = useMemo(() => {
    const now = new Date();
    const todayLabel = formatDayMonth(now);
    const y = now.getFullYear();
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - 6);
    const weekStartLabel = formatDayMonth(weekStart);

    return {
      today: `Today (${todayLabel}, Hourly Breakdown)`,
      week: `Last 7 days (${weekStartLabel} - ${todayLabel})`,
      month: `All 12 Months (Jan - Dec ${y})`,
      year: `Year-wise Basis (${y - 2}, ${y - 1}, ${y})`,
      summaryYear: `Year-wise Transaction Summary (${y - 2}, ${y - 1}, ${y})`,
      summaryYearPeriod: `Year-wise (${y - 2} - ${y})`,
      summaryMonth: `All 12 Months Transaction Summary (${y})`,
    };
  }, []);

  const maxTrendAmount = useMemo(() => {
    const maxVal = Math.max(...trendData.map((d) => Number(d.amount) || 0), 0);
    if (maxVal <= 0) return 50000;
    const order = Math.pow(10, Math.floor(Math.log10(maxVal)));
    const rounded = Math.ceil(maxVal / order) * order;
    return Math.max(rounded, 10000);
  }, [trendData]);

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

  const totalCollectedPeriod = useMemo(() => {
    const sum = revenueByService.reduce((acc, s) => acc + (Number(s.totalCollected) || 0), 0);
    return formatCurrency(sum);
  }, [revenueByService]);

  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const donutSlices = useMemo(() => {
    return revenueByService.reduce(
      (acc, slice) => {
        const pct = Number(slice.percentage) || 0;
        const offset = -((acc.runningPercent / 100) * circumference);
        acc.items.push({
          ...slice,
          percentage: pct,
          strokeDasharray: `${(pct / 100) * circumference} ${circumference}`,
          strokeDashoffset: offset,
        });
        acc.runningPercent += pct;
        return acc;
      },
      { items: [], runningPercent: 0 }
    ).items;
  }, [revenueByService, circumference]);

  const isYearly = timeFilter.toLowerCase().includes("year");
  const isMonth = timeFilter.toLowerCase().includes("month");
  const isToday = timeFilter.toLowerCase().includes("today");

  return (
    <div className="space-y-6 pt-2 font-['Inter',sans-serif]">
      <div>
        <h2 className="text-base sm:text-lg font-medium text-slate-700">
          Collection Analytics
        </h2>
        <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
          Explore revenue trends by service and time period.
        </p>
      </div>

      {/* ROW 1: Collection Trend Bar Chart & Summary Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200/70 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5">
              <div>
                <h3 className="text-sm sm:text-base font-medium text-slate-700">
                  Collection Trend
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
                  {selectedService} •{" "}
                  {isToday
                    ? dynamicDateLabels.today
                    : isMonth
                      ? dynamicDateLabels.month
                      : isYearly
                        ? dynamicDateLabels.year
                        : dynamicDateLabels.week}{" "}
                  • successful collections
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap self-start sm:self-auto">
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/70 text-[11px]">
                  {[
                    { id: "Today", label: "Today" },
                    { id: "Week", label: "Week" },
                    { id: "Month", label: "Month" },
                    { id: "Year", label: "Year" },
                  ].map((t) => {
                    const isActive = timeFilter.toLowerCase() === t.id.toLowerCase();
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
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-hide mb-5">
              {SERVICE_FILTERS.map((s) => (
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

            <div className="flex items-center gap-4 text-[11px] text-slate-400 mb-2 font-normal">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#2563EB]" />
                Collection (₹)
              </span>
            </div>

            <div className="relative h-60 pt-4 pb-5">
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

              <div className="h-full flex items-end justify-around pl-14 pr-2 pb-1 relative z-10">
                {trendData.map((item) => {
                  const maxBarHeightPx = 155;
                  const amt = Number(item.amount) || 0;
                  const barHeightPx =
                    maxTrendAmount > 0 ? Math.round((amt / maxTrendAmount) * maxBarHeightPx) : 0;

                  return (
                    <div
                      key={item.dayLabel}
                      className="h-full flex flex-col justify-end items-center group relative cursor-pointer"
                    >
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-150 absolute -top-11 bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded-md shadow-lg pointer-events-none whitespace-nowrap z-30 font-normal">
                        <div className="font-medium text-blue-200">
                          {item.date || item.dayLabel}
                        </div>
                        <div>
                          Collection:{" "}
                          <span className="font-medium text-white">
                            {item.formatted || formatCurrency(amt)}
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-300">
                          {item.count} successful transactions
                        </div>
                      </div>

                      <div
                        style={{
                          height: `${amt > 0 ? Math.max(12, barHeightPx) : 4}px`,
                          width: isYearly ? "54px" : isMonth ? "18px" : isToday ? "44px" : "36px",
                          background:
                            amt > 0
                              ? "linear-gradient(180deg, #3B82F6 0%, #1D4ED8 100%)"
                              : "#E2E8F0",
                        }}
                        className="rounded-t-md transition-all duration-300 group-hover:brightness-110 shadow-xs shrink-0"
                      />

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
            {isLoading
              ? "Loading live analytics..."
              : "Analytics computed live across confirmed transactions."}
          </p>
        </div>

        {/* Transaction Summary Table */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200/70 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-2.5 mb-3.5">
              <span className="text-[10px] font-normal text-slate-400 block">
                {selectedService} •{" "}
                {isToday
                  ? "Today"
                  : isMonth
                    ? "All 12 Months"
                    : isYearly
                      ? dynamicDateLabels.summaryYearPeriod
                      : "Last 7 days"}{" "}
                • successful collections
              </span>
              <h3 className="text-sm sm:text-base font-medium text-slate-700 mt-0.5">
                {isToday
                  ? "Today Hourly Transaction Summary"
                  : isMonth
                    ? dynamicDateLabels.summaryMonth
                    : isYearly
                      ? dynamicDateLabels.summaryYear
                      : "Last 7 Days Transaction Summary"}
              </h3>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-100 max-h-[300px] overflow-y-auto">
              <table className="w-full text-left text-[11px] border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200/70 text-slate-500 font-medium sticky top-0 bg-slate-50 z-10">
                    <th className="py-2 px-2.5">Date / Period</th>
                    <th className="py-2 px-2.5 text-center">Successful Txns</th>
                    <th className="py-2 px-2.5 text-right">Collection</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-normal text-slate-600">
                  {trendData.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-6 text-center text-slate-400">
                        {isLoading ? "Loading summary..." : "No confirmed transactions in this period."}
                      </td>
                    </tr>
                  ) : (
                    [...trendData].reverse().map((row) => (
                      <tr key={row.date || row.dayLabel} className="hover:bg-slate-50/50">
                        <td className="py-2 px-2.5 text-slate-700 font-normal whitespace-nowrap">
                          {row.date || row.dayLabel}
                        </td>
                        <td className="py-2 px-2.5 text-center text-slate-500 font-normal">
                          {row.count}
                        </td>
                        <td className="py-2 px-2.5 text-right font-medium text-slate-700 whitespace-nowrap">
                          {row.formatted || formatCurrency(row.amount)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-[10px] text-slate-400 mt-4 pt-2.5 border-t border-slate-100 font-normal">
            Summary breakdown for the selected trend period.
          </p>
        </div>
      </div>

      {/* ROW 2: Revenue by Service Donut + Breakdown */}
      <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs p-4 sm:p-5 flex flex-col justify-between">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-100 pb-3 mb-4">
            <div>
              <h3 className="text-sm sm:text-base font-medium text-slate-700">
                Revenue by Service
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
                Share and breakdown of successful collections across services ({revenueTimeFilter})
              </p>
            </div>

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
                    className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-2">
            <div className="lg:col-span-5 flex flex-col sm:flex-row items-center justify-center gap-5 lg:border-r lg:border-slate-100 lg:pr-6">
              <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 160 160">
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    stroke="#F1F5F9"
                    strokeWidth="18"
                    fill="transparent"
                  />
                  {donutSlices.map((slice) => {
                    if (slice.percentage <= 0) return null;
                    return (
                      <circle
                        key={slice.service}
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

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <span className="text-sm sm:text-base font-medium text-slate-700 tracking-tight">
                    {totalCollectedPeriod}
                  </span>
                  <span className="text-[9px] text-slate-400 font-normal">
                    Total collected
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-[11px] w-full sm:w-auto font-normal">
                {revenueByService.map((item) => (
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

            <div className="lg:col-span-7 space-y-3.5">
              {revenueByService.map((item) => (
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
                      {item.formattedCollected || formatCurrency(item.totalCollected)}
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {item.percentage}% of total
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-normal">
          <span>{revenueTimeFilter} distribution & totals</span>
          <span>Successful payments only</span>
        </div>
      </div>
    </div>
  );
};

export default CollectionAnalytics;
