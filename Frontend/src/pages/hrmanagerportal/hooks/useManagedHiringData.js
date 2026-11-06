import { useState, useMemo, useCallback } from 'react';
import { INITIAL_HR_DATA, INITIAL_TARGET_HISTORY } from '../data/managedHiringPortalData';

/**
 * Custom dynamic hook for Managed Hiring Portal data, filters, and operations.
 * Designed for full reusability and seamless transition to backend APIs.
 */
export function useManagedHiringData() {
  const [hrList, setHrList] = useState(INITIAL_HR_DATA);
  const [targetHistory, setTargetHistory] = useState(INITIAL_TARGET_HISTORY);
  const [reportPeriod, setReportPeriod] = useState('This month');
  const [searchQuery, setSearchQuery] = useState('');
  const [targetStatusFilter, setTargetStatusFilter] = useState('All target statuses');
  const [selectedHrId, setSelectedHrId] = useState('hr-1');
  const [performanceScope, setPerformanceScope] = useState('Overall performance');

  // Modal states
  const [jobPostsModalHr, setJobPostsModalHr] = useState(null);
  const [setTargetModalHr, setSetTargetModalHr] = useState(null);

  // Compute Top Summary KPI Metrics
  const computedMetrics = useMemo(() => {
    const appsToday = hrList.reduce((acc, h) => acc + (h.today || 0), 0);
    const appsPeriod = hrList.reduce((acc, h) => acc + (h.applications || 0), 0);
    const interviewsDone = hrList.reduce((acc, h) => acc + (h.interviewsDone || 0), 0);
    const pendingInterviews = hrList.reduce((acc, h) => acc + (h.pendingInterviews || 0), 0);
    const combinedTarget = hrList.reduce((acc, h) => acc + (h.target || 0), 0);
    const percentage = combinedTarget > 0 ? Math.round((appsPeriod / combinedTarget) * 100) : 0;

    return {
      appsToday,
      appsPeriod,
      interviewsDone,
      pendingInterviews,
      combinedTarget,
      percentage,
    };
  }, [hrList]);

  // Filtered HR list by search query & status filter
  const filteredHrList = useMemo(() => {
    return hrList.filter((hr) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        hr.name.toLowerCase().includes(q) ||
        hr.hrId.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (targetStatusFilter === 'All target statuses') return true;

      const pct = hr.target > 0 ? Math.round((hr.applications / hr.target) * 100) : 0;
      if (targetStatusFilter === 'In progress') return pct >= 80 && pct < 100;
      if (targetStatusFilter === 'Below target') return pct < 80;
      if (targetStatusFilter === 'Target met') return pct >= 100;

      return true;
    });
  }, [hrList, searchQuery, targetStatusFilter]);

  // Ranked HRs (Leaderboard)
  const rankedHrList = useMemo(() => {
    return [...hrList].sort((a, b) => b.applications - a.applications);
  }, [hrList]);

  // Needs Attention HRs (Lowest target achievement percentage first)
  const needsAttentionList = useMemo(() => {
    return [...hrList].sort((a, b) => {
      const pctA = a.target > 0 ? a.applications / a.target : 0;
      const pctB = b.target > 0 ? b.applications / b.target : 0;
      return pctA - pctB;
    });
  }, [hrList]);

  // Currently selected HR object
  const selectedHr = useMemo(() => {
    return hrList.find((h) => h.id === selectedHrId) || hrList[0] || null;
  }, [hrList, selectedHrId]);

  // Target update action
  const updateTarget = useCallback(
    ({ hrId, newTarget, reportMonth = 'October 2026', note = '', changedBy = 'Vikram Sharma' }) => {
      const prevHr = hrList.find((h) => h.id === hrId || h.hrId === hrId);
      const prevTarget = prevHr ? prevHr.target : 0;

      setHrList((prev) =>
        prev.map((h) => {
          if (h.id === hrId || h.hrId === hrId) {
            return { ...h, target: Number(newTarget) };
          }
          return h;
        })
      );

      const newLog = {
        id: `th-${Date.now()}`,
        dateTime: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
        hrName: prevHr ? prevHr.name : 'Unknown HR',
        hrId: prevHr ? prevHr.hrId : hrId,
        reportMonth,
        previousTarget: prevTarget,
        newTarget: Number(newTarget),
        changedBy,
        note: note || 'Target updated',
      };

      setTargetHistory((prev) => [newLog, ...prev]);
    },
    [hrList]
  );

  // CSV Export action
  const exportCsv = useCallback(() => {
    const headers = [
      'HR Account,HR ID,Today,Applications,Interviews Done,Pending Interviews,Target,Progress %,Status',
    ];
    const rows = filteredHrList.map((h) => {
      const pct = h.target > 0 ? Math.round((h.applications / h.target) * 100) : 0;
      const status = pct < 80 ? 'Below target' : pct >= 100 ? 'Target achieved' : 'In progress';
      return `"${h.name}","${h.hrId}",${h.today},${h.applications},${h.interviewsDone},${h.pendingInterviews},${h.target},${pct}%,${status}`;
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `monthly_hr_performance_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [filteredHrList]);

  return {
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
  };
}

