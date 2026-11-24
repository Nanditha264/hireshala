import { useState, useMemo, useEffect } from 'react';
import toast from 'react-hot-toast';
import StatsOverview from './Components/StatsOverview';
import SearchFilterBar from './Components/SearchFilter';
import RecruiterTable from './Components/RecruiterTable';
import ViewRecruiterModal from './Components/ViewRecruiterModal';
import RecruiterAccountDetails from './Components/RecruiterAccountDetails';
import CommonPagination from '../../../components/admin/common/CommonPagination';
import {
  getAdminRecruiters,
  getAdminRecruiterById,
  updateAdminRecruiterStatus,
} from '../../../services/admin/admin-recruiters';
import {
  mapBackendRecruiters,
  mergeRecruiterDetails,
  toBackendRecruiterStatus,
  toUiRecruiterStatus,
} from './utils/recruiterMapper';
import { filterRecruiters, formatDate } from './utils/recruiterFilters';
import { recruiters as mockRecruiters } from './Components/recruiterData';

const PAGE_SIZE = 100; // backend maximum per request

// Walks every backend page (the API caps a page at PAGE_SIZE) and returns all recruiters.
const fetchAllRecruiters = async () => {
  const recruiters = [];
  let currentPage = 1;
  let totalPages = 1;

  while (currentPage <= totalPages) {
    const res = await getAdminRecruiters({ page: currentPage, limit: PAGE_SIZE });
    if (!res.success) {
      return { recruiters: [], error: res.message || 'Failed to load recruiters' };
    }
    const payload = res.data?.data;
    recruiters.push(...mapBackendRecruiters(payload?.recruiters));
    totalPages = payload?.pagination?.totalPages || 1;
    currentPage += 1;
  }

  return { recruiters, error: '' };
};

export default function RecruiterAccountStatus() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All locations');
  const [sizeFilter, setSizeFilter] = useState('All company sizes');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [lastLoginFilter, setLastLoginFilter] = useState('Any last login');

  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Modal / View State
  const [selectedRecruiter, setSelectedRecruiter] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'details'

  // Load every recruiter page from the backend; filtering/pagination stay client-side.
  useEffect(() => {
    let isActive = true;

    const load = async () => {
      const result = await fetchAllRecruiters();
      if (!isActive) return;
      setData(result.recruiters);
      setLoadError(result.error);
      setIsLoading(false);
    };
    void load();

    return () => {
      isActive = false;
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setIsLoading(true);
    setLoadError('');
    setReloadKey((key) => key + 1);
  };

  // Extract unique locations and company sizes
  const locations = useMemo(() => {
    return Array.from(new Set(data.map((r) => r.location).filter(Boolean)));
  }, [data]);

  const companySizes = useMemo(() => {
    return [
      '1–10 employees',
      '11–50 employees',
      '51–200 employees',
      '201–500 employees',
      '500+ employees',
    ];
  }, []);

  // Compute status counts for the tabs
  const statusCounts = useMemo(() => {
    return {
      All: data.length,
      'Incomplete profiles': data.filter((r) =>
        r.status?.toLowerCase().includes('incomplete')
      ).length,
      'Pending verification': data.filter((r) =>
        r.status?.toLowerCase().includes('pending')
      ).length,
      Verified: data.filter(
        (r) =>
          r.status?.toLowerCase().includes('verified') ||
          r.status?.toLowerCase().includes('approved')
      ).length,
      Rejected: data.filter((r) => r.status?.toLowerCase().includes('rejected'))
        .length,
      Blacklist: data.filter((r) =>
        r.status?.toLowerCase().includes('blacklist')
      ).length,
    };
  }, [data]);

  // Filtered dataset
  const filtered = useMemo(
    () =>
      filterRecruiters(data, {
        statusFilter,
        locationFilter,
        sizeFilter,
        startDate,
        endDate,
        lastLoginFilter,
        search,
      }),
    [
      data,
      statusFilter,
      locationFilter,
      sizeFilter,
      startDate,
      endDate,
      lastLoginFilter,
      search,
    ]
  );

  // Pagination
  const pageCount = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const start = (page - 1) * rowsPerPage;
  const pageRows = filtered.slice(start, start + rowsPerPage);

  // Reset Filters
  const handleReset = () => {
    setSearch('');
    setStatusFilter('All');
    setLocationFilter('All locations');
    setSizeFilter('All company sizes');
    setStartDate('');
    setEndDate('');
    setLastLoginFilter('Any last login');
    setPage(1);
  };

  // Status and Access Update Handlers.
  // Persists the verification status through the API and resolves to true on success.
  const handleUpdateStatus = async (id, newStatus, newAccessStatus) => {
    const current = data.find((r) => r.id === id);
    const backendStatus = toBackendRecruiterStatus(newStatus);

    if (!backendStatus || (current && newStatus === current.status)) {
      toast.error(
        newAccessStatus
          ? 'Blocking or unblocking access is not supported yet'
          : `"${newStatus}" is not supported yet`
      );
      return false;
    }

    const res = await updateAdminRecruiterStatus(id, backendStatus);
    if (!res.success) {
      toast.error(res.message || 'Failed to update recruiter status');
      return false;
    }

    const savedStatus = res.data?.data?.accountStatus || backendStatus;
    const uiStatus = toUiRecruiterStatus(savedStatus);
    setData((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const updated = {
          ...r,
          status: uiStatus,
          accountStatus: savedStatus,
          accessStatus: newAccessStatus || r.accessStatus,
          accessBlocked: false,
        };
        if (selectedRecruiter && selectedRecruiter.id === id) {
          setSelectedRecruiter(updated);
        }
        return updated;
      })
    );
    toast.success(`Recruiter status updated to "${uiStatus}"`);
    return true;
  };

  // Local-only edits (e.g. admin notes) - there is no backend endpoint for these yet.
  const handleUpdateRecruiter = (updatedRecruiter) => {
    setData((prev) =>
      prev.map((r) => (r.id === updatedRecruiter.id ? updatedRecruiter : r))
    );
    setSelectedRecruiter(updatedRecruiter);
  };

  // The backend has no recruiter delete endpoint, so nothing is removed.
  const handleDeleteRecruiter = () => {
    toast.error('Deleting a recruiter account is not supported yet');
  };

  const handleView = async (recruiter) => {
    setSelectedRecruiter(recruiter);
    setViewMode('details');

    // Enrich the list row with company details (location, industry, ...).
    const res = await getAdminRecruiterById(recruiter.id);
    if (res.success) {
      const enriched = mergeRecruiterDetails(recruiter, res.data?.data);
      setData((prev) => prev.map((r) => (r.id === enriched.id ? enriched : r)));
      setSelectedRecruiter((current) =>
        current && current.id === enriched.id ? { ...current, ...enriched, status: current.status } : current
      );
    }
  };

  // CSV Export handler
  const handleExportCSV = (recordsToExport) => {
    const list = recordsToExport || filtered;
    if (list.length === 0) {
      alert('No records to export');
      return;
    }

    const headers = [
      'S.No',
      'Company Name',
      'Recruiter Name',
      'Unique ID',
      'Designation',
      'Email ID',
      'Mobile No',
      'Location',
      'Company Website',
      'Company Size',
      'Headquarters',
      'Account Creation Date',
      'Account Status',
      'Last Login',
    ];

    const csvRows = list.map((r, i) => [
      i + 1,
      `"${r.company}"`,
      `"${r.name}"`,
      `"${r.uniqueId}"`,
      `"${r.designation}"`,
      `"${r.email}"`,
      `"${r.mobile}"`,
      `"${r.location}"`,
      `"${r.website || ''}"`,
      `"${r.companySize}"`,
      `"${r.headquarters || r.location}"`,
      `"${r.accountCreationDate}"`,
      `"${r.status}"`,
      `"${r.lastLogin}"`,
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...csvRows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `recruiter_accounts_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (viewMode === 'details' && selectedRecruiter) {
    return (
      <RecruiterAccountDetails
        recruiter={selectedRecruiter}
        onBack={() => {
          setViewMode('list');
          setSelectedRecruiter(null);
        }}
        onUpdateStatus={handleUpdateStatus}
        onUpdateRecruiter={handleUpdateRecruiter}
        onDelete={handleDeleteRecruiter}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Top Breadcrumb & Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>

          <p className="text-xs text-slate-500 mt-0.5">
            Review company recruiters, verify submitted profiles and manage account access.
          </p>
        </div>

        {/* Export Data Button */}

      </div>

      {loadError ? (
        <div className="flex items-center justify-between rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <span>{loadError}</span>
          <button
            type="button"
            onClick={handleRetry}
            className="font-medium underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      ) : null}
      {isLoading ? (
        <p className="text-xs text-slate-500">Loading recruiter accounts...</p>
      ) : null}

      {/* 4 KPI Cards */}
      <StatsOverview
        stats={{
          total: data.length,
          createdToday: data.filter((r) => (r.accountCreationDate || '') === formatDate(new Date())).length,
          createdThisMonth: data.filter((r) =>
            (r.accountCreationDate || '').startsWith(formatDate(new Date()).slice(0, 7))
          ).length,
          createdThisYear: data.filter((r) =>
            (r.accountCreationDate || '').startsWith(String(new Date().getFullYear()))
          ).length,
        }}
      />

      {/* Recruiter Directory (Filters & Status Tabs) */}
      <SearchFilterBar
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        statusFilter={statusFilter}
        onStatusFilterChange={(tab) => {
          setStatusFilter(tab);
          setPage(1);
        }}
        statusCounts={statusCounts}
        locationFilter={locationFilter}
        onLocationFilterChange={(loc) => {
          setLocationFilter(loc);
          setPage(1);
        }}
        sizeFilter={sizeFilter}
        onSizeFilterChange={(sz) => {
          setSizeFilter(sz);
          setPage(1);
        }}
        startDate={startDate}
        endDate={endDate}
        onDateRangeChange={({ startDate, endDate }) => {
          setStartDate(startDate || '');
          setEndDate(endDate || '');
          setPage(1);
        }}
        onDateRangeClear={() => {
          setStartDate('');
          setEndDate('');
          setPage(1);
        }}
        lastLoginFilter={lastLoginFilter}
        onLastLoginFilterChange={(l) => {
          setLastLoginFilter(l);
          setPage(1);
        }}
        onReset={handleReset}
        locations={locations}
        companySizes={companySizes}
      />

      {/* Recruiter Account List Table with attached Pagination */}
      <RecruiterTable
        rows={pageRows}
        onViewRecruiter={handleView}
        onExportFiltered={() => handleExportCSV(filtered)}
        pagination={
          <CommonPagination
            currentPage={page}
            totalPages={pageCount}
            totalItems={filtered.length}
            rowsPerPage={rowsPerPage}
            onPageChange={setPage}
            onRowsPerPageChange={(n) => {
              setRowsPerPage(n);
              setPage(1);
            }}
          />
        }
      />

      {/* View & Review Modal */}
      <ViewRecruiterModal
        isOpen={isModalOpen}
        recruiter={selectedRecruiter}
        onClose={() => setIsModalOpen(false)}
        onUpdateStatus={handleUpdateStatus}
        onUpdateRecruiter={handleUpdateRecruiter}
        onDelete={handleDeleteRecruiter}
      />
    </div>
  );
}