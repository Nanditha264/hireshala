import { useState, useEffect, useMemo } from "react";
import {
  TrendingUp,
  BarChart3,
  PieChart,
  MapPin,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { getStudentAnalytics } from "../../../../services/admin/candidate-management";
import {
  buildRegistrationTrendData,
  computeTrendScale,
  getBarHeightPercent,
} from "../utils/studentAnalyticsUtils";

const PERIOD_OPTIONS = [
  { id: "all", label: "All Time" },
  { id: "this_year", label: "This Year" },
  { id: "this_month", label: "This Month" },
  { id: "this_week", label: "This Week" },
];

const getTooltipAlignmentClass = (idx, total) => {
  if (idx <= 1) return "left-0";
  if (idx >= total - 2) return "right-0";
  return "left-1/2 -translate-x-1/2";
};

const getBarFillClass = (count, isHovered) => {
  if (count <= 0) {
    return isHovered ? "bg-slate-300" : "bg-slate-200";
  }
  return isHovered
    ? "bg-[#0A58D0]"
    : "bg-gradient-to-t from-blue-500/80 to-[#0A58D0]/90 hover:opacity-90";
};

/**
 * Interactive Real-Time Student Accounts Analytics & Visual Insights
 * Lightweight SVG-based charts with responsive tooltips and zero external heavy libraries.
 */
export default function StudentAccountsAnalytics({
  period = "all",
  onRefreshStats,
}) {
  const [selectedPeriod, setSelectedPeriod] = useState(period || "all");
  const [refreshCount, setRefreshCount] = useState(0);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const requestKey = `${selectedPeriod}|${refreshCount}`;
  const [analyticsState, setAnalyticsState] = useState({
    key: "",
    data: null,
    error: "",
  });

  useEffect(() => {
    let active = true;
    const loadAnalytics = async () => {
      try {
        const res = await getStudentAnalytics({ period: selectedPeriod });
        if (!active) return;
        if (res?.success && res.data) {
          setAnalyticsState({
            key: requestKey,
            data: res.data.data || res.data,
            error: "",
          });
        } else {
          setAnalyticsState({
            key: requestKey,
            data: null,
            error: res?.message || "Failed to load analytics data.",
          });
        }
      } catch (err) {
        if (!active) return;
        console.error("Failed to fetch analytics:", err);
        setAnalyticsState({
          key: requestKey,
          data: null,
          error: "Failed to load analytics data.",
        });
      }
    };

    void loadAnalytics();
    return () => {
      active = false;
    };
  }, [selectedPeriod, requestKey]);

  const isLoading = analyticsState.key !== requestKey;
  const analyticsData = analyticsState.data;
  const errorMessage = isLoading ? "" : analyticsState.error;

  // Handle period change (effect handles the fetch once per period change)
  const handlePeriodChange = (newPeriod) => {
    setHoveredPoint(null);
    if (newPeriod === selectedPeriod) {
      setRefreshCount((prev) => prev + 1);
    } else {
      setSelectedPeriod(newPeriod);
    }
    if (onRefreshStats) {
      void onRefreshStats(newPeriod);
    }
  };

  // Complete Registration Trend Data (all 12 months or daily buckets)
  const trendData = useMemo(
    () => buildRegistrationTrendData(analyticsData, selectedPeriod),
    [analyticsData, selectedPeriod]
  );

  const trendScale = useMemo(
    () => computeTrendScale(trendData.points),
    [trendData.points]
  );

  // Degree Distribution
  const degreeDistribution = useMemo(() => {
    const degrees = analyticsData?.degreeDistribution || [];
    const total = degrees.reduce((acc, curr) => acc + (curr.count || 0), 0) || 1;
    return degrees.map((item) => ({
      name: item._id || "Other",
      count: item.count || 0,
      percentage: Math.round(((item.count || 0) / total) * 100),
    }));
  }, [analyticsData]);

  // State Distribution
  const stateDistribution = useMemo(() => {
    const states = analyticsData?.stateDistribution || [];
    const total = states.reduce((acc, curr) => acc + (curr.count || 0), 0) || 1;
    return states.map((item) => ({
      name: item._id || "Other",
      count: item.count || 0,
      percentage: Math.round(((item.count || 0) / total) * 100),
    }));
  }, [analyticsData]);

  // Profile Completion Breakdown
  const completionStats = useMemo(() => {
    const list = analyticsData?.profileCompletion || [];
    let complete = 0;
    let incomplete = 0;
    list.forEach((item) => {
      if (item._id === true || String(item._id) === "true") {
        complete += item.count || 0;
      } else {
        incomplete += item.count || 0;
      }
    });
    const total = complete + incomplete || 1;
    return {
      complete,
      incomplete,
      completePct: Math.round((complete / total) * 100),
      incompletePct: Math.round((incomplete / total) * 100),
      total: complete + incomplete,
    };
  }, [analyticsData]);

  // Experience breakdown
  const experienceStats = useMemo(() => {
    const list = analyticsData?.experienceBreakdown || [];
    let experienced = 0;
    let freshers = 0;
    list.forEach((item) => {
      if (item._id === true || String(item._id) === "true") {
        experienced += item.count || 0;
      } else {
        freshers += item.count || 0;
      }
    });
    const total = experienced + freshers || 1;
    return {
      experienced,
      freshers,
      experiencedPct: Math.round((experienced / total) * 100),
      freshersPct: Math.round((freshers / total) * 100),
      total: experienced + freshers,
    };
  }, [analyticsData]);

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-2xs space-y-6">
      {/* Analytics Header & Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-blue-50 text-[#0A58D0]">
              <BarChart3 className="w-5 h-5" />
            </span>
            <h3 className="text-base font-semibold text-slate-800">
              Candidate Analytics & Visual Distribution
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time visual insights on candidate registration trends, academic streams, and completion rates.
          </p>
        </div>

        {/* Period Selector & Refresh Button */}
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            {PERIOD_OPTIONS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => handlePeriodChange(p.id)}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors cursor-pointer ${
                  selectedPeriod === p.id
                    ? "bg-white text-[#0A58D0] shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRefreshCount((prev) => prev + 1)}
            disabled={isLoading}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
            title="Refresh Analytics"
            aria-label="Refresh Analytics"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin text-[#0A58D0]" : ""}`} />
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="py-16 text-center text-slate-400">
          <div className="inline-flex items-center gap-2 text-sm">
            <div className="w-4 h-4 border-2 border-[#0A58D0] border-t-transparent rounded-full animate-spin" />
            <span>Loading real-time analytics data...</span>
          </div>
        </div>
      )}

      {!isLoading && errorMessage && (
        <div className="py-10 text-center space-y-3">
          <p className="text-sm text-rose-600 font-medium">{errorMessage}</p>
          <button
            type="button"
            onClick={() => setRefreshCount((prev) => prev + 1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {!isLoading && !errorMessage && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 1. Registration Growth Trend */}
          <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/30 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#0A58D0]" />
                <h4 className="text-xs font-semibold text-slate-700">Registration Growth Trend</h4>
              </div>
              <span className="text-[11px] text-slate-400">
                {trendData.subtitle} · Total: {trendData.totalCount.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="relative pt-7 pb-1">
              <div className="relative h-36 pl-8">
                {/* Y-Axis Gridlines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                  {trendScale.ticks.map((tick, tickIdx) => (
                    <div key={`${tickIdx}-${tick}`} className="relative w-full h-0">
                      <span className="absolute left-0 -top-2 w-7 text-[9px] text-slate-400 text-right pr-1.5">
                        {tick}
                      </span>
                      <div
                        className={`ml-8 border-b ${
                          tick === 0 ? "border-slate-300" : "border-slate-200/70 border-dashed"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                {/* Plot Bars */}
                <div
                  className={`relative z-10 h-full flex items-end ${
                    trendData.points.length > 15 ? "gap-0.5" : "gap-1 sm:gap-1.5"
                  }`}
                >
                  {trendData.points.map((item, idx) => {
                    const heightPct = getBarHeightPercent(item.count, trendScale.maxScale);
                    const isHovered = hoveredPoint === idx;
                    const candidateLabel = item.count === 1 ? "candidate" : "candidates";
                    const tooltipAlign = getTooltipAlignmentClass(idx, trendData.points.length);
                    const barFill = getBarFillClass(item.count, isHovered);

                    return (
                      <button
                        key={item.key}
                        type="button"
                        aria-label={`${item.fullLabel}: ${item.count} ${candidateLabel}`}
                        className="flex-1 min-w-0 h-full flex items-end justify-center relative group cursor-pointer focus:outline-none"
                        onMouseEnter={() => setHoveredPoint(idx)}
                        onMouseLeave={() => setHoveredPoint(null)}
                        onFocus={() => setHoveredPoint(idx)}
                        onBlur={() => setHoveredPoint(null)}
                      >
                        {isHovered && (
                          <div
                            className={`absolute -top-7 ${tooltipAlign} bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded shadow whitespace-nowrap z-20 pointer-events-none`}
                          >
                            {item.fullLabel}: {item.count} {candidateLabel}
                          </div>
                        )}
                        <div
                          className={`w-full max-w-[28px] rounded-t-md transition-all duration-300 ${barFill} ${
                            heightPct === 0 ? "h-[3px]" : ""
                          }`}
                          style={heightPct > 0 ? { height: `${heightPct}%` } : undefined}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* X-Axis Labels */}
              <div
                className={`pl-8 mt-1.5 flex items-center ${
                  trendData.points.length > 15 ? "gap-0.5" : "gap-1 sm:gap-1.5"
                }`}
              >
                {trendData.points.map((item) => (
                  <div key={item.key} className="flex-1 min-w-0 text-center">
                    <span
                      className={
                        item.showTick
                          ? "text-[10px] text-slate-500 font-medium whitespace-nowrap"
                          : "sr-only"
                      }
                    >
                      {item.shortLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Profile Completion Ratio */}
          <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/30 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <PieChart className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-semibold text-slate-700">Profile Completion & Readiness</h4>
              </div>
              <span className="text-[11px] text-slate-400">Total: {completionStats.total}</span>
            </div>

            <div className="space-y-4 my-auto">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Complete Profile
                  </span>
                  <span className="font-semibold text-emerald-700">
                    {completionStats.complete} ({completionStats.completePct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${completionStats.completePct}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                    Incomplete Profile
                  </span>
                  <span className="font-semibold text-amber-700">
                    {completionStats.incomplete} ({completionStats.incompletePct}%)
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-500"
                    style={{ width: `${completionStats.incompletePct}%` }}
                  />
                </div>
              </div>

              {/* Experience split */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                  Experienced: <strong className="text-slate-800">{experienceStats.experienced} ({experienceStats.experiencedPct}%)</strong>
                </span>
                <span>
                  Freshers: <strong className="text-slate-800">{experienceStats.freshers} ({experienceStats.freshersPct}%)</strong>
                </span>
              </div>
            </div>
          </div>

          {/* 3. Degree Distribution */}
          <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-purple-600" />
                <h4 className="text-xs font-semibold text-slate-700">Degree & Academic Stream</h4>
              </div>
              <span className="text-[11px] text-slate-400">Top candidate qualifications</span>
            </div>

            <div className="space-y-2.5">
              {degreeDistribution.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">No academic data available</p>
              ) : (
                degreeDistribution.slice(0, 5).map((deg) => (
                  <div key={deg.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-700 font-medium truncate">{deg.name}</span>
                      <span className="text-slate-500">{deg.count} ({deg.percentage}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-full transition-all duration-500"
                        style={{ width: `${deg.percentage}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 4. State & Talent Hubs */}
          <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/30">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-600" />
                <h4 className="text-xs font-semibold text-slate-700">Top Geographical Talent Hubs</h4>
              </div>
              <span className="text-[11px] text-slate-400">Candidate state breakdown</span>
            </div>

            <div className="space-y-2.5">
              {stateDistribution.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">No location data available</p>
              ) : (
                stateDistribution.slice(0, 5).map((st) => (
                  <div key={st.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-700 font-medium truncate">{st.name}</span>
                      <span className="text-slate-500">{st.count} ({st.percentage}%)</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-500 rounded-full transition-all duration-500"
                        style={{ width: `${st.percentage}%` }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
