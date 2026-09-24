import React, { useState, useMemo } from 'react';
// // --- Your existing components: point these imports at your real files ---
// import Sidebar from '../components/Sidebar';
// import Header from '../components/Header';
import StatsOverview from './Components/StatsOverview';
import SearchFilterBar from './Components/SearchFilter';
import RecruiterTable from './Components/RecruiterTable';
import CommonPagination from './../../../components/admin/common/CommonPagination';
import { recruiters } from './Components/recruiterData';

export default function RecruiterAccountStatus() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All'); // Added state for dropdown filter
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(13);

  // Filter recruiters based on BOTH search query AND dropdown filter option
  const filtered = useMemo(() => {
    return recruiters.filter((r) => {
      // 1. Status Filter match
      const matchesFilter =
        filterType === 'All' ||
        r.status?.toLowerCase() === filterType.toLowerCase();

      // 2. Search Query match
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        r.company?.toLowerCase().includes(q) ||
        r.name?.toLowerCase().includes(q) ||
        r.status?.toLowerCase().includes(q) ||
        r.personalEmail?.toLowerCase().includes(q) ||
        r.contact?.toString().toLowerCase().includes(q) ||
        r.mobile?.toString().toLowerCase().includes(q);

      return matchesFilter && matchesSearch;
    });
  }, [search, filterType]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const start = (page - 1) * rowsPerPage;
  const pageRows = filtered.slice(start, start + rowsPerPage);

  const stats = {
    total: recruiters.length,
    underReview: recruiters.filter((r) => r.status === 'Under Review').length,
    rejected: recruiters.filter((r) => r.status === 'Rejected').length,
    approved: recruiters.filter((r) => r.status === 'Approved').length,
  };

  return (
    <div className="flex min-h-screen mt-[-20px] bg-[#F5F7FB]">
      {/* ---------- Sidebar (already built — import your real component) ---------- */}

      {/* <div className="flex-1 flex flex-col min-w-0"> */}
      {/* ---------- Header (already built — import your real component) ---------- */}
      {/* <Header title="Recruiter Account Status" /> */}

      <main className="flex-1 min-w-0 p-6 space-y-5">
        {/* Page title — visible on mobile only (desktop header already shows it) */}
        <h1 className="md:hidden text-[24px] font-bold text-[#1E355B] -mt-1 mb-1">
          Recruiter Account Status
        </h1>

        <StatsOverview stats={stats} />

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <SearchFilterBar
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              filterType={filterType}
              setFilterType={(selectedFilter) => {
                setFilterType(selectedFilter);
                setPage(1); // Reset to page 1 when filter changes
              }}
            />
          </div>

          <RecruiterTable rows={pageRows} />

          <div className="border-t border-gray-100">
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
          </div>
        </div>
      </main>
      {/* {/* </div> */}
    </div>
  );
}