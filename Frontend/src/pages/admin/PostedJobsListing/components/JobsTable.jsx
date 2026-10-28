import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, X, RotateCcw, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import { jobsData as initialJobsData } from './mock.js';
import ViewJobModal from './ViewJobModal';
import JobApplicationsModal from './JobApplicationsModal';
import CommonPagination from '../../../../components/admin/common/CommonPagination';
import DateRangePickerPopover from '../../../../components/admin/common/DateRangePickerPopover';
import ViewButton from '../../../../components/admin/common/ViewButton';

const STATUS_TABS = [
  { key: 'All', label: 'All' },
  { key: 'Under Review', label: 'Under Review' },
  { key: 'Rejected', label: 'Rejected' },
  { key: 'Approved / Live', label: 'Approved / Live' },
  { key: 'Recheck', label: 'Recheck' },
  { key: 'Expired', label: 'Expired' },
  { key: 'Closed', label: 'Closed' },
  { key: 'On Hold', label: 'On Hold' },
];

const parseDate = (dStr) => {
  if (!dStr) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(dStr)) {
    return new Date(dStr);
  }
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(dStr)) {
    const [d, m, y] = dStr.split('/');
    return new Date(`${y}-${m}-${d}`);
  }
  const d = new Date(dStr);
  return isNaN(d.getTime()) ? null : d;
};

export default function JobsTable({
  jobs = initialJobsData,
  onStatusChange,
}) {
  const dataSource = jobs && jobs.length > 0 ? jobs : initialJobsData;

  const [searchTerm, setSearchTerm] = useState('');
  const [statusTab, setStatusTab] = useState('All');
  const [workModeFilter, setWorkModeFilter] = useState('All work modes');
  const [postTypeFilter, setPostTypeFilter] = useState('All post types');
  const [locationFilter, setLocationFilter] = useState('All locations');
  const [packageFilter, setPackageFilter] = useState('All packages');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Modals state
  const [selectedJob, setSelectedJob] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [applicationsJob, setApplicationsJob] = useState(null);
  const [isApplicationsModalOpen, setIsApplicationsModalOpen] = useState(false);

  // Status Counts
  const statusCounts = useMemo(() => {
    const counts = {
      All: dataSource.length,
      'Under Review': 0,
      Rejected: 0,
      'Approved / Live': 0,
      Recheck: 0,
      Expired: 0,
      Closed: 0,
      'On Hold': 0,
    };

    dataSource.forEach((item) => {
      const s = (item.status || '').toLowerCase();
      if (s === 'under review' || s === 'pending') counts['Under Review'] += 1;
      else if (s === 'rejected' || s === 'delete') counts.Rejected += 1;
      else if (s === 'live' || s === 'approved') counts['Approved / Live'] += 1;
      else if (s === 'recheck') counts.Recheck += 1;
      else if (s === 'expired') counts.Expired += 1;
      else if (s === 'closed') counts.Closed += 1;
      else if (s === 'on hold') counts['On Hold'] += 1;
    });

    return counts;
  }, [dataSource]);

  // Unique locations for dropdown
  const locations = useMemo(() => {
    const set = new Set();
    dataSource.forEach((i) => {
      if (i.location) set.add(i.location);
    });
    return Array.from(set);
  }, [dataSource]);

  // Filtered List
  const filteredJobs = useMemo(() => {
    return dataSource.filter((item) => {
      const title = item.jobTitle || item.title || '';
      const company = item.company || '';
      const recruiterName = item.recruiter?.name || item.recruiterName || '';
      const email = item.recruiter?.email || item.email || '';
      const uniqueId = item.uniqueId || (item.job_id ? `JOB-${item.job_id}` : '');
      const mode = (item.mode || '').toLowerCase();
      const location = item.location || '';
      const postType = (item.postType || 'Paid').toLowerCase();

      // 1. Search filter
      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        const matches =
          title.toLowerCase().includes(q) ||
          company.toLowerCase().includes(q) ||
          recruiterName.toLowerCase().includes(q) ||
          email.toLowerCase().includes(q) ||
          uniqueId.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // 2. Status Tab Filter
      if (statusTab !== 'All') {
        const s = (item.status || '').toLowerCase();
        if (statusTab === 'Under Review' && s !== 'under review' && s !== 'pending') return false;
        if (statusTab === 'Rejected' && s !== 'rejected' && s !== 'delete') return false;
        if (
          statusTab === 'Approved / Live' &&
          s !== 'live' &&
          s !== 'approved'
        )
          return false;
        if (statusTab === 'Recheck' && s !== 'recheck') return false;
        if (statusTab === 'Expired' && s !== 'expired') return false;
        if (statusTab === 'Closed' && s !== 'closed') return false;
        if (statusTab === 'On Hold' && s !== 'on hold') return false;
      }

      // 3. Work Mode Filter
      if (
        workModeFilter !== 'All work modes' &&
        mode !== workModeFilter.toLowerCase()
      ) {
        return false;
      }

      // 4. Post Type Filter
      if (
        postTypeFilter !== 'All post types' &&
        postType !== postTypeFilter.toLowerCase()
      ) {
        return false;
      }

      // 5. Location Filter
      if (
        locationFilter !== 'All locations' &&
        location !== locationFilter
      ) {
        return false;
      }

      // 6. Package Filter (Paid / Free or high/low package)
      if (packageFilter !== 'All packages') {
        const pkg = (item.package || item.salary || '').toLowerCase();
        if (packageFilter === '> 15 LPA' && !pkg.includes('18') && !pkg.includes('20') && !pkg.includes('22') && !pkg.includes('24') && !pkg.includes('25') && !pkg.includes('28')) return false;
        if (packageFilter === '<= 15 LPA' && (pkg.includes('18') || pkg.includes('20') || pkg.includes('22') || pkg.includes('24') || pkg.includes('25') || pkg.includes('28'))) return false;
      }

      // 7. Date Filter (Start Date / End Date Range)
      if (startDate) {
        const itemDate = parseDate(item.postedDate);
        const start = parseDate(startDate);
        if (itemDate && start) {
          start.setHours(0, 0, 0, 0);
          if (itemDate < start) return false;
        }
      }
      if (endDate) {
        const itemDate = parseDate(item.postedDate);
        const end = parseDate(endDate);
        if (itemDate && end) {
          end.setHours(23, 59, 59, 999);
          if (itemDate > end) return false;
        }
      }

      return true;
    });
  }, [
    dataSource,
    searchTerm,
    statusTab,
    workModeFilter,
    postTypeFilter,
    locationFilter,
    packageFilter,
    startDate,
    endDate,
  ]);

  // Pagination calculation
  const totalItems = filteredJobs.length;
  const totalPages = totalItems === 0 ? 0 : Math.ceil(totalItems / rowsPerPage);
  const paginatedJobs = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredJobs.slice(start, start + rowsPerPage);
  }, [filteredJobs, currentPage, rowsPerPage]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setStatusTab('All');
    setWorkModeFilter('All work modes');
    setPostTypeFilter('All post types');
    setLocationFilter('All locations');
    setPackageFilter('All packages');
    setStartDate('');
    setEndDate('');
    setCurrentPage(1);
    toast.success('Filters reset to default');
  };

  const handleExportCSV = (isDateRangeOnly = false) => {
    if (filteredJobs.length === 0) {
      toast.error('No job records found to export');
      return;
    }

    if (isDateRangeOnly && !startDate && !endDate) {
      toast('Exporting all records. Select a date range to filter exports.', {
        icon: 'ℹ️',
      });
    }

    const headers = [
      'S.NO',
      'JOB PROFILE',
      'UNIQUE ID',
      'COMPANY',
      'RECRUITER NAME',
      'RECRUITER ID',
      'EMAIL ID',
      'MOBILE NO',
      'PACKAGE',
      'WORK MODE',
      'LOCATION',
      'DATE POSTED',
      'STATUS',
      'TOTAL APPLICATIONS',
      'SELECTED',
      'REJECTED',
      'PENDING INTERVIEW',
    ];

    const rows = filteredJobs.map((item, idx) => {
      const title = item.jobTitle || item.title || '';
      const uniqueId = item.uniqueId || (item.job_id ? `JOB-${item.job_id}` : '');
      const company = item.company || '';
      const recruiterName = item.recruiter?.name || item.recruiterName || '';
      const isManaged = Boolean(
        item.isManaged ||
        item.isManagedRecruiter ||
        item.recruiter?.isManaged ||
        (item.recruiterRole && item.recruiterRole.toLowerCase().includes('managed')) ||
        (item.recruiter?.role && item.recruiter?.role.toLowerCase().includes('managed')) ||
        (item.recruiterID && String(item.recruiterID).toUpperCase().includes('HSMR')) ||
        (item.recruiter?.id && String(item.recruiter?.id).toUpperCase().includes('HSMR'))
      );
      const padNum = String(idx + 1).padStart(2, '0');
      const recruiterID = item.recruiterID || item.recruiter?.id || (isManaged ? `HSMR${padNum}` : `HSR${padNum}`);
      const email = item.recruiter?.email || item.email || '';
      const mobile = item.recruiter?.phone || item.mobile || '';
      const packageVal = item.package || item.salary || '';
      const mode = item.mode ? (item.mode.charAt(0).toUpperCase() + item.mode.slice(1)) : 'Remote';
      const location = item.location || '';
      const postedDate = item.postedDate || '';
      const status = item.status === 'Pending' ? 'Under Review' : (item.status || 'Under Review');
      const activity = item.activity || {
        totalApplications: item.application || 45,
        selected: 4,
        rejected: 14,
        pendingInterview: 8,
      };

      return [
        idx + 1,
        `"${title.replace(/"/g, '""')}"`,
        uniqueId,
        `"${company.replace(/"/g, '""')}"`,
        `"${recruiterName.replace(/"/g, '""')}"`,
        recruiterID,
        email,
        mobile,
        `"${packageVal.replace(/"/g, '""')}"`,
        mode,
        `"${location.replace(/"/g, '""')}"`,
        postedDate,
        status,
        activity.totalApplications ?? 0,
        activity.selected ?? 0,
        activity.rejected ?? 0,
        activity.pendingInterview ?? 0,
      ];
    });

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const dateRangeSuffix = startDate && endDate ? `_${startDate}_to_${endDate}` : '';
    link.setAttribute('download', `job_posts${dateRangeSuffix}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filteredJobs.length} job post(s) successfully`);
  };

  const handleOpenViewModal = (item) => {
    setSelectedJob(item);
    setIsViewModalOpen(true);
  };

  const handleOpenApplicationsModal = (item) => {
    setApplicationsJob(item);
    setIsApplicationsModalOpen(true);
  };

  const getStatusBadge = (status) => {
    const s = (status || '').toLowerCase();
    switch (s) {
      case 'live':
      case 'approved':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            Live
          </span>
        );
      case 'under review':
      case 'pending':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-amber-50 text-amber-700 border border-amber-200/60">
            Under Review
          </span>
        );
      case 'recheck':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-purple-50 text-purple-700 border border-purple-200/60">
            Recheck
          </span>
        );
      case 'rejected':
      case 'delete':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-rose-50 text-rose-700 border border-rose-200/60">
            Rejected
          </span>
        );
      case 'on hold':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-sky-50 text-sky-700 border border-sky-200/60">
            On Hold
          </span>
        );
      case 'closed':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-slate-100 text-slate-600 border border-slate-200">
            Closed
          </span>
        );
      case 'expired':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-slate-100 text-slate-600 border border-slate-200">
            Expired
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-slate-100 text-slate-600 border border-slate-200">
            {status}
          </span>
        );
    }
  };

  const getPostTypeBadge = (postType) => {
    if (postType === 'Free') {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-blue-50 text-blue-700 border border-blue-200/60">
          Free
        </span>
      );
    }
    return (
      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-purple-50 text-purple-700 border border-purple-200/60">
        Paid
      </span>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs font-['Inter',sans-serif] overflow-hidden">
      {/* 1. Header: Title, Subtitle, Reset & Export Data */}
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
        <div>
          <h2 className="text-base font-semibold text-slate-800 tracking-tight">
            Job posts
          </h2>
          <p className="text-xs text-slate-400 font-normal mt-0.5">
            Choose a status or filter to find a listing.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleResetFilters}
            className="h-9 px-3.5 text-xs rounded-xl bg-white border border-slate-200/90 text-slate-600 hover:bg-slate-50 font-normal inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
            title="Reset all filters"
          >
            <RotateCcw size={13} />
            <span>Reset filters</span>
          </button>

          <button
            type="button"
            onClick={() => handleExportCSV(false)}
            className="h-9 px-4 text-xs rounded-xl bg-[#005DF6] hover:bg-[#0048C0] text-white font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
            title="Export filtered jobs to CSV"
          >
            <Download size={14} />
            <span>Export Data</span>
          </button>
        </div>
      </div>

      {/* 2. Status Tabs Bar (Horizontal scrolling pills) */}
      <div className="px-4 sm:px-5 py-3 border-b border-slate-100 bg-[#FAFBFD] overflow-x-auto scrollbar-hide">
        <div className="flex items-center gap-2 min-w-max">
          {STATUS_TABS.map((tab) => {
            const count = statusCounts[tab.key] ?? 0;
            const isActive = statusTab === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusTab(tab.key);
                  setCurrentPage(1);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer select-none shrink-0 ${isActive
                  ? 'bg-[#005DF6] text-white shadow-xs font-medium'
                  : 'bg-white border border-slate-200/90 text-slate-600 hover:bg-slate-50 hover:border-slate-300 font-normal'
                  }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] ${isActive
                    ? 'bg-white/20 text-white font-medium'
                    : 'bg-slate-100 text-slate-500 font-normal'
                    }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Filter Controls Bar */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-white">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px]">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search job, company, recruiter, email..."
              className="w-full h-9 pl-9 pr-8 text-xs bg-white border border-slate-200/90 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all shadow-2xs font-normal"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setCurrentPage(1);
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Work Mode Dropdown */}
          <div className="relative min-w-[130px]">
            <select
              value={workModeFilter}
              onChange={(e) => {
                setWorkModeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full appearance-none h-9 pl-3 pr-8 text-xs bg-white border border-slate-200/90 rounded-xl text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer shadow-2xs font-normal"
            >
              <option value="All work modes">All work modes</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Post Type Dropdown */}
          <div className="relative min-w-[120px]">
            <select
              value={postTypeFilter}
              onChange={(e) => {
                setPostTypeFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full appearance-none h-9 pl-3 pr-8 text-xs bg-white border border-slate-200/90 rounded-xl text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer shadow-2xs font-normal"
            >
              <option value="All post types">All post types</option>
              <option value="Paid">Paid</option>
              <option value="Free">Free</option>
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Location Dropdown */}
          <div className="relative min-w-[125px]">
            <select
              value={locationFilter}
              onChange={(e) => {
                setLocationFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full appearance-none h-9 pl-3 pr-8 text-xs bg-white border border-slate-200/90 rounded-xl text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer shadow-2xs font-normal"
            >
              <option value="All locations">All locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Package Dropdown */}
          <div className="relative min-w-[125px]">
            <select
              value={packageFilter}
              onChange={(e) => {
                setPackageFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full appearance-none h-9 pl-3 pr-8 text-xs bg-white border border-slate-200/90 rounded-xl text-slate-700 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#005DF6]/15 focus:border-[#005DF6] transition-all cursor-pointer shadow-2xs font-normal"
            >
              <option value="All packages">All packages</option>
              <option value="> 15 LPA">&gt; 15 LPA</option>
              <option value="<= 15 LPA">&lt;= 15 LPA</option>
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Creation Date Range Picker with Presets & Clear */}
          <div className="w-[190px] sm:w-[210px]">
            <DateRangePickerPopover
              startDate={startDate}
              endDate={endDate}
              onChange={({ startDate: s, endDate: e }) => {
                setStartDate(s);
                setEndDate(e);
                setCurrentPage(1);
              }}
              onClear={() => {
                setStartDate('');
                setEndDate('');
                setCurrentPage(1);
              }}
              placeholder="Any date range"
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* 4. Table Area with Crisp Clean Alignment and Light Typography */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1550px] text-left border-collapse text-[11px]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
              <th className="px-3 py-3 text-center w-[50px]">S.NO.</th>
              <th className="px-3 py-3 text-left min-w-[200px] whitespace-nowrap">JOB PROFILE</th>
              <th className="px-3 py-3 text-left min-w-[140px] whitespace-nowrap">RECRUITER NAME</th>
              <th className="px-3 py-3 text-left min-w-[140px] whitespace-nowrap">RECRUITER ID</th>
              <th className="px-3 py-3 text-left min-w-[150px] whitespace-nowrap">COMPANY NAME</th>
              <th className="px-3 py-3 text-left min-w-[110px] whitespace-nowrap">MOBILE NO.</th>
              <th className="px-3 py-3 text-left min-w-[180px] whitespace-nowrap">EMAIL ID</th>
              <th className="px-3 py-3 text-left min-w-[120px] whitespace-nowrap">PACKAGE</th>
              <th className="px-3 py-3 text-left min-w-[100px] whitespace-nowrap">WORK MODE</th>
              <th className="px-3 py-3 text-left min-w-[100px] whitespace-nowrap">LOCATION</th>
              <th className="px-3 py-3 text-left min-w-[105px] whitespace-nowrap">DATE POSTED</th>
              <th className="px-3 py-3 text-center min-w-[110px] whitespace-nowrap">STATUS</th>
              <th className="px-3 py-3 text-left min-w-[220px] whitespace-nowrap">APPLICATIONS / ACTIVITY</th>
              <th className="px-3 py-3 text-center sticky right-0 bg-[#FAFBFD] border-l border-slate-200/70 text-slate-400 font-medium z-20 whitespace-nowrap min-w-[80px]">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white text-[11px] font-normal">
            {paginatedJobs.length === 0 ? (
              <tr>
                <td
                  colSpan={14}
                  className="px-4 py-12 text-center text-slate-400 text-xs font-normal"
                >
                  No job posts found matching your search and filter criteria.
                </td>
              </tr>
            ) : (
              paginatedJobs.map((item, idx) => {
                const title = item.jobTitle || item.title || 'Software Engineer';
                const recruiterName = item.recruiter?.name || item.recruiterName || 'HR Lead';
                const isManaged = Boolean(
                  item.isManaged ||
                  item.isManagedRecruiter ||
                  item.recruiter?.isManaged ||
                  (item.recruiterRole && item.recruiterRole.toLowerCase().includes('managed')) ||
                  (item.recruiter?.role && item.recruiter?.role.toLowerCase().includes('managed')) ||
                  (item.recruiterID && String(item.recruiterID).toUpperCase().includes('HSMR')) ||
                  (item.recruiter?.id && String(item.recruiter?.id).toUpperCase().includes('HSMR'))
                );
                const serialNum = (currentPage - 1) * rowsPerPage + idx + 1;
                const padNum = String(serialNum).padStart(2, '0');
                const recruiterID = item.recruiterID || item.recruiter?.id || (isManaged ? `HSMR${padNum}` : `HSR${padNum}`);
                const company = item.company || 'Company';
                const mobile = item.recruiter?.phone || item.mobile || '+91 98765 43210';
                const email = item.recruiter?.email || item.email || 'careers@example.com';
                const packageVal = item.package || item.salary || '12 LPA';
                const mode = item.mode ? (item.mode.charAt(0).toUpperCase() + item.mode.slice(1)) : 'Remote';
                const location = item.location || 'Remote';
                const postType = item.postType || 'Paid';
                const postedDate = item.postedDate || '28 Oct 2026';
                const rawStatus = item.status === 'Pending' ? 'Under Review' : (item.status || 'Under Review');
                const activity = item.activity || {
                  totalApplications: item.application || 45,
                  selected: 4,
                  rejected: 14,
                  pendingInterview: 8,
                };

                return (
                  <tr
                    key={item.job_id || item.id || idx}
                    className="hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal"
                  >
                    {/* 1. S.NO. */}
                    <td className="px-3 py-2.5 text-center text-slate-400 font-normal">
                      {(currentPage - 1) * rowsPerPage + idx + 1}
                    </td>

                    {/* 2. JOB PROFILE */}
                    <td className="px-3 py-2.5 text-left font-normal text-slate-700 whitespace-nowrap">
                      {title}
                    </td>

                    {/* 3. RECRUITER NAME */}
                    <td className="px-3 py-2.5 text-left text-slate-600 font-normal whitespace-nowrap">
                      {recruiterName}
                    </td>

                    {/* 4. RECRUITER ID */}
                    <td className="px-3 py-2.5 text-left text-blue-600 font-normal whitespace-nowrap">
                      {recruiterID}
                    </td>

                    {/* 5. COMPANY NAME */}
                    <td className="px-3 py-2.5 text-left font-normal text-slate-600 whitespace-nowrap">
                      {company}
                    </td>

                    {/* 6. MOBILE NO. */}
                    <td className="px-3 py-2.5 text-left text-slate-500 font-normal whitespace-nowrap">
                      {mobile}
                    </td>

                    {/* 7. EMAIL ID */}
                    <td className="px-3 py-2.5 text-left text-slate-500 font-normal whitespace-nowrap">
                      {email}
                    </td>

                    {/* 8. PACKAGE */}
                    <td className="px-3 py-2.5 text-left text-slate-700 font-normal whitespace-nowrap">
                      {packageVal}
                    </td>

                    {/* 9. WORK MODE */}
                    <td className="px-3 py-2.5 text-left text-slate-600 font-normal whitespace-nowrap">
                      {mode}
                    </td>

                    {/* 10. LOCATION */}
                    <td className="px-3 py-2.5 text-left text-slate-600 font-normal whitespace-nowrap">
                      {location}
                    </td>

                    {/* 12. DATE POSTED */}
                    <td className="px-3 py-2.5 text-left text-slate-500 font-normal whitespace-nowrap">
                      {postedDate}
                    </td>

                    {/* 13. STATUS */}
                    <td className="px-3 py-2.5 text-center whitespace-nowrap">
                      {getStatusBadge(rawStatus)}
                    </td>

                    {/* 14. APPLICATIONS / ACTIVITY */}
                    <td className="px-3 py-2.5 text-left whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-500 font-normal leading-tight">
                          {activity.totalApplications ?? 0} apps
                        </span>
                        <button
                          type="button"
                          onClick={() => handleOpenApplicationsModal(item)}
                          className="px-2.5 py-1 rounded-lg bg-[#005DF6] hover:bg-[#0048C0] text-white text-[10px] font-normal shadow-2xs transition-colors cursor-pointer"
                        >
                          Applications
                        </button>
                      </div>
                    </td>

                    {/* 15. ACTION */}
                    <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                      <ViewButton
                        onClick={() => handleOpenViewModal(item)}
                        label="View"
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* 5. Pagination Bar (CommonPagination component with custom page sizes) */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        pageSizeOptions={[10, 25, 50, 100, 500, 1000]}
        onPageChange={(page) => setCurrentPage(page)}
        onRowsPerPageChange={(size) => {
          setRowsPerPage(size);
          setCurrentPage(1);
        }}
      />

      {/* View Job Details Modal */}
      <ViewJobModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        job={selectedJob}
        onStatusChange={onStatusChange}
        onOpenApplications={(item) => {
          setIsViewModalOpen(false);
          handleOpenApplicationsModal(item);
        }}
      />

      {/* Applications Modal */}
      <JobApplicationsModal
        isOpen={isApplicationsModalOpen}
        onClose={() => setIsApplicationsModalOpen(false)}
        job={applicationsJob}
      />
    </div>
  );
}
