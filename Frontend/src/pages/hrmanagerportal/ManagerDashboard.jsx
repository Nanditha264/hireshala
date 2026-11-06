import React from 'react';
import { ChevronDown } from 'lucide-react';
import { useManagedHiringData } from './hooks/useManagedHiringData';
import {
  StatsCards,
  MonthlyHRPerformanceTable,
  IndividualHRPerformance,
  HRLeaderboard,
  NeedsAttentionCard,
  TargetSettingHistoryTable,
  JobPostsModal,
  SetTargetModal,
} from './components';

export default function ManagedHiringDashboard() {
  const {
    hrList,
    targetHistory,
    reportPeriod,
    setReportPeriod,
    searchQuery,
    setSearchQuery,
    targetStatusFilter,
    setTargetStatusFilter,
    selectedHrId,
    setSelectedHrId,
    performanceScope,
    setPerformanceScope,
    computedMetrics,
    filteredHrList,
    rankedHrList,
    needsAttentionList,
    selectedHr,
    jobPostsModalHr,
    setJobPostsModalHr,
    setTargetModalHr,
    setSetTargetModalHr,
    updateTarget,
    exportCsv,
  } = useManagedHiringData();

  return (
    <div className="space-y-5 pb-16 font-['Inter',sans-serif] text-slate-800">
      {/* 1. Header with Title & Report Period Dropdown */}
      <div
        id="dashboard-overview"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs scroll-mt-20"
      >
        <div>

          
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Manager Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Monitor your assigned HR team's applications, interviews, job posts and monthly targets.
          </p>
        </div>

        {/* Report Period Selector */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            REPORT PERIOD
          </span>
          <div className="relative">
            <select
              value={reportPeriod}
              onChange={(e) => setReportPeriod(e.target.value)}
              className="appearance-none bg-white border border-slate-200 text-xs font-semibold text-slate-700 py-1.5 pl-3 pr-8 rounded-lg hover:border-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="This month">This month</option>
              <option value="Today">Today</option>
              <option value="Last month">Last month</option>
              <option value="This year">This year</option>
              <option value="All time">All time</option>
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* 2. Top 4 Metric Cards Row (Dynamic & Reusable) */}
      <StatsCards metrics={computedMetrics} reportPeriod={reportPeriod} />

      {/* 3. Section 1: Monthly HR Performance Table (Dynamic & Reusable) */}
      <MonthlyHRPerformanceTable
        hrList={filteredHrList}
        reportPeriod={reportPeriod}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        targetStatusFilter={targetStatusFilter}
        onStatusFilterChange={setTargetStatusFilter}
        onResetFilters={() => {
          setSearchQuery('');
          setTargetStatusFilter('All target statuses');
        }}
        onExportCsv={exportCsv}
        onViewPosts={(hr) => setJobPostsModalHr(hr)}
        onSetTarget={(hr) => setSetTargetModalHr(hr)}
      />

      {/* 4. Section 2: Individual HR Performance (Dynamic & Reusable) */}
      <IndividualHRPerformance
        hrList={hrList}
        selectedHr={selectedHr}
        selectedHrId={selectedHrId}
        onSelectHr={setSelectedHrId}
        performanceScope={performanceScope}
        onSelectScope={setPerformanceScope}
      />

      {/* 5. Section 3: Two Columns (Leaderboard & Needs Attention) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <HRLeaderboard rankedHrList={rankedHrList} reportPeriod={reportPeriod} />
        <NeedsAttentionCard needsAttentionList={needsAttentionList} />
      </div>

      {/* 6. Section 4: Target Setting History Table (Dynamic & Reusable) */}
      <TargetSettingHistoryTable historyList={targetHistory} />

      {/* Bottom Info Banner */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500 leading-relaxed">
        <p>
          <span className="font-semibold text-slate-700">Demo data:</span> HR names, application
          counts, interview counts and job posts are sample records for UI testing. Target changes
          work dynamically in this browser session. Monthly history, team rankings and needs-attention
          views are included. Connect the portal to your backend to store live data, enforce manager
          access and retain permanent audit history.
        </p>
      </div>

      {/* Job Posts Modal */}
      {jobPostsModalHr && (
        <JobPostsModal hr={jobPostsModalHr} onClose={() => setJobPostsModalHr(null)} />
      )}

      {/* Set Target Modal */}
      {setTargetModalHr && (
        <SetTargetModal
          hr={setTargetModalHr}
          reportPeriod={reportPeriod}
          onClose={() => setSetTargetModalHr(null)}
          onSave={updateTarget}
        />
      )}
    </div>
  );
}
