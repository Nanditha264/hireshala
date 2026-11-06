import React, { useMemo, useState } from 'react';
import EnquiryStats from './EnquiryStats.jsx';
import EnquiryToolbar from './EnquiryToolbar.jsx';
import EnquiryTable from './EnquiryTable.jsx';
import CommonPagination from '../common/CommonPagination.jsx';
import EnquiryModal from './EnquiryModal.jsx';

export default function EnquiryModule({
  title,
  subtitle,
  initialData = [],
  categoryColumn = { key: 'internshipProfile', label: 'Internship Profile' },
  exportFilename = 'enquiries',
  searchPlaceholder = 'Search by name, ID, email or mobile...',
}) {
  const [enquiries, setEnquiries] = useState(initialData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusValue, setStatusValue] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'sNo', direction: 'asc' });

  // Dynamic live stats calculation
  const stats = useMemo(() => {
    const total = enquiries.length;
    const pending = enquiries.filter((e) => e.status === 'Pending').length;
    const resolved = enquiries.filter((e) => e.status === 'Resolved').length;
    return { total, pending, resolved };
  }, [enquiries]);

  // Column definitions including dynamic category column
  const columns = useMemo(() => {
    return [
      { key: 'sNo', label: 'S.No.' },
      { key: 'uniqueId', label: 'Unique ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email ID' },
      { key: 'mobile', label: 'Mobile No.' },
      categoryColumn,
      { key: 'enquiryDate', label: 'Enquiry Date' },
      { key: 'status', label: 'Status' },
    ];
  }, [categoryColumn]);

  // Handle column sorting toggle
  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
    setCurrentPage(1);
  };

  // Filter and sort enquiries
  const filteredAndSortedEnquiries = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const filtered = enquiries.filter((item) => {
      if (statusValue !== 'All' && item.status !== statusValue) {
        return false;
      }

      if (term.length > 0) {
        const matchesName = item.name?.toLowerCase().includes(term);
        const matchesId = item.uniqueId?.toLowerCase().includes(term);
        const matchesEmail = item.email?.toLowerCase().includes(term);
        const matchesMobile = (item.mobile || item.whatsapp)?.toLowerCase().includes(term);
        const categoryVal = item[categoryColumn.key]?.toLowerCase();
        const matchesCategory = categoryVal?.includes(term);

        if (!matchesName && !matchesId && !matchesEmail && !matchesMobile && !matchesCategory) {
          return false;
        }
      }

      if (fromDate && item.rawDate && item.rawDate < fromDate) {
        return false;
      }
      if (toDate && item.rawDate && item.rawDate > toDate) {
        return false;
      }

      return true;
    });

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [enquiries, searchTerm, statusValue, fromDate, toDate, sortConfig, categoryColumn.key]);

  const totalItems = filteredAndSortedEnquiries.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const pageEnquiries = useMemo(() => {
    const start = (safePage - 1) * rowsPerPage;
    return filteredAndSortedEnquiries.slice(start, start + rowsPerPage);
  }, [filteredAndSortedEnquiries, safePage, rowsPerPage]);

  const handleReset = () => {
    setSearchTerm('');
    setStatusValue('All');
    setFromDate('');
    setToDate('');
    setSortConfig({ key: 'sNo', direction: 'asc' });
    setCurrentPage(1);
  };

  const handleExport = () => {
    const headers = [
      'S.No.',
      'Unique ID',
      'Name',
      'Email ID',
      'Mobile No.',
      categoryColumn.label,
      'Enquiry Date',
      'Status',
    ];

    const csvRows = [
      headers.join(','),
      ...filteredAndSortedEnquiries.map((e) =>
        [
          e.sNo,
          `"${e.uniqueId}"`,
          `"${e.name}"`,
          `"${e.email}"`,
          `"${e.mobile || e.whatsapp}"`,
          `"${e[categoryColumn.key] || ''}"`,
          `"${e.enquiryDate}"`,
          `"${e.status}"`,
        ].join(',')
      ),
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${exportFilename}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleStatusUpdate = (id, newStatus) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
    );
    setSelectedEnquiry((prev) =>
      prev && prev.id === id ? { ...prev, status: newStatus } : prev
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header (Title & Subtitle) */}
      {(title || subtitle) && (
        <div className="flex flex-col gap-1 w-full font-['Inter',sans-serif]">
          {title && (
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-500 font-normal mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {/* Top 3 Metric Stat Cards */}
      <EnquiryStats stats={stats} />

      {/* Main Content Panel: Toolbar + Table + Pagination */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
        <EnquiryToolbar
          searchTerm={searchTerm}
          onSearchChange={(val) => {
            setSearchTerm(val);
            setCurrentPage(1);
          }}
          statusValue={statusValue}
          onStatusChange={(val) => {
            setStatusValue(val);
            setCurrentPage(1);
          }}
          fromDate={fromDate}
          onFromDateChange={(val) => {
            setFromDate(val);
            setCurrentPage(1);
          }}
          toDate={toDate}
          onToDateChange={(val) => {
            setToDate(val);
            setCurrentPage(1);
          }}
          onReset={handleReset}
          onExport={handleExport}
          placeholder={searchPlaceholder}
        />

        <EnquiryTable
          columns={columns}
          enquiries={pageEnquiries}
          onViewProfile={(item) => setSelectedEnquiry(item)}
          sortConfig={sortConfig}
          onSort={handleSort}
        />

        <CommonPagination
          currentPage={safePage}
          totalPages={totalPages}
          totalItems={totalItems}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(size) => {
            setRowsPerPage(size);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Interactive Details Modal */}
      {selectedEnquiry && (
        <EnquiryModal
          enquiry={selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
          onStatusChange={handleStatusUpdate}
          categoryLabel={categoryColumn.label}
          categoryKey={categoryColumn.key}
        />
      )}
    </div>
  );
}
