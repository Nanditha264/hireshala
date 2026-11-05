import React, { useState, useMemo } from 'react';
import { Download, ChevronRight } from 'lucide-react';
import StatsOverview from './Components/StatsOverview';
import SearchFilterBar from './Components/SearchFilter';
import RecruiterTable from './Components/RecruiterTable';
import ViewRecruiterModal from './Components/ViewRecruiterModal';
import RecruiterAccountDetails from './Components/RecruiterAccountDetails';
import CommonPagination from '../../../components/admin/common/CommonPagination';
import { recruiters as initialRecruiters } from './Components/recruiterData';

export default function RecruiterAccountStatus() {
  const [data, setData] = useState(initialRecruiters);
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
  const filtered = useMemo(() => {
    return data.filter((r) => {
      // 1. Status Filter
      if (statusFilter !== 'All') {
        const normStatus = (r.status || '').toLowerCase();
        if (
          statusFilter === 'Incomplete profiles' &&
          !normStatus.includes('incomplete')
        ) {
          return false;
        }
        if (
          statusFilter === 'Pending verification' &&
          !normStatus.includes('pending')
        ) {
          return false;
        }
        if (
          statusFilter === 'Verified' &&
          !normStatus.includes('verified') &&
          !normStatus.includes('approved')
        ) {
          return false;
        }
        if (statusFilter === 'Rejected' && !normStatus.includes('rejected')) {
          return false;
        }
        if (statusFilter === 'Blacklist' && !normStatus.includes('blacklist')) {
          return false;
        }
      }

      // 2. Location Filter
      if (locationFilter !== 'All locations' && r.location !== locationFilter) {
        return false;
      }

      // 3. Company Size Filter
      if (sizeFilter !== 'All company sizes' && r.companySize !== sizeFilter) {
        return false;
      }

      // 4. Creation Date Range Filter
      if (startDate) {
        const itemDate = r.accountCreationDate || '';
        if (itemDate < startDate) return false;
      }
      if (endDate) {
        const itemDate = r.accountCreationDate || '';
        if (itemDate > endDate) return false;
      }

      // 5. Last Login Filter
      if (lastLoginFilter !== 'Any last login') {
        const login = r.lastLogin || '';
        if (lastLoginFilter === 'Today' && !login.startsWith('2026-10-28'))
          return false;
        if (
          lastLoginFilter === 'This Week' &&
          !login.startsWith('2026-10-2') &&
          !login.startsWith('2026-10-1')
        )
          return false;
        if (lastLoginFilter === 'This Month' && !login.startsWith('2026-10'))
          return false;
        if (lastLoginFilter === 'Never' && login !== 'Never') return false;
      }

      // 6. Search Query
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const matches =
          r.company?.toLowerCase().includes(q) ||
          r.name?.toLowerCase().includes(q) ||
          r.uniqueId?.toLowerCase().includes(q) ||
          r.email?.toLowerCase().includes(q) ||
          r.mobile?.toLowerCase().includes(q) ||
          r.location?.toLowerCase().includes(q) ||
          r.designation?.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    });
  }, [
    data,
    statusFilter,
    locationFilter,
    sizeFilter,
    startDate,
    endDate,
    lastLoginFilter,
    search,
  ]);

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

  // Status and Access Update Handlers
  const handleUpdateStatus = (id, newStatus, newAccessStatus) => {
    setData((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const updated = {
            ...r,
            status: newStatus || r.status,
            accessStatus: newAccessStatus || r.accessStatus,
            accessBlocked:
              newAccessStatus === 'Blocked' || newStatus === 'Blacklist',
          };
          if (selectedRecruiter && selectedRecruiter.id === id) {
            setSelectedRecruiter(updated);
          }
          return updated;
        }
        return r;
      })
    );
  };

  const handleUpdateRecruiter = (updatedRecruiter) => {
    setData((prev) =>
      prev.map((r) => (r.id === updatedRecruiter.id ? updatedRecruiter : r))
    );
    setSelectedRecruiter(updatedRecruiter);
  };

  const handleDeleteRecruiter = (id) => {
    setData((prev) => prev.filter((r) => r.id !== id));
    if (selectedRecruiter && selectedRecruiter.id === id) {
      setSelectedRecruiter(null);
      setViewMode('list');
      setIsModalOpen(false);
    }
  };

  const handleView = (recruiter) => {
    setSelectedRecruiter(recruiter);
    setViewMode('details');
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

      {/* 4 KPI Cards */}
      <StatsOverview
        stats={{
          total: data.length,
          createdToday: 2,
          createdThisMonth: 6,
          createdThisYear: data.length,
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