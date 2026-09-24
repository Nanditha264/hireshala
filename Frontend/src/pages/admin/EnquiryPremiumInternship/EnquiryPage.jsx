import { useMemo, useState } from 'react';
import StatsOverview from './Components/StatsOverview.jsx';
import TableToolbar from './Components/TableToolbar.jsx';
import EnquiryTable from './Components/EnquiryTable.jsx';
import CommonPagination from './../../../components/admin/common/CommonPagination';
import EnquiryDetailsModal from './Components/EnquiryDetailsModal.jsx';
import { dummyEnquiries, computeStats } from './Components/data.js';

export default function EnquiryPage() {
  const [enquiries, setEnquiries] = useState(dummyEnquiries);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusValue, setStatusValue] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const stats = useMemo(() => computeStats(enquiries), [enquiries]);

  const filteredEnquiries = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return enquiries.filter((e) => {
      const matchesStatus = statusValue === 'All' || e.status === statusValue;
      const matchesSearch =
        term.length === 0 ||
        e.name.toLowerCase().includes(term) ||
        e.email.toLowerCase().includes(term) ||
        e.whatsapp.toLowerCase().includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [enquiries, searchTerm, statusValue]);

  const totalItems = filteredEnquiries.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const pageEnquiries = useMemo(() => {
    const start = (safePage - 1) * rowsPerPage;
    return filteredEnquiries.slice(start, start + rowsPerPage);
  }, [filteredEnquiries, safePage, rowsPerPage]);

  const rangeStart = totalItems === 0 ? 0 : (safePage - 1) * rowsPerPage + 1;
  const rangeEnd = Math.min(safePage * rowsPerPage, totalItems);

  function handleSearchChange(value) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  function handleStatusChange(value) {
    setStatusValue(value);
    setCurrentPage(1);
  }

  function handleRowsPerPageChange(value) {
    setRowsPerPage(value);
    setCurrentPage(1);
  }

  function handleExport() {
    window.alert(`Exporting ${totalItems} enquiries...`);
  }

  function handleViewProfile(enquiry) {
    setSelectedEnquiry(enquiry);
  }

  function handleCloseModal() {
    setSelectedEnquiry(null);
  }

  function handleStatusUpdate(id, newStatus) {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
    );
    setSelectedEnquiry((prev) => (prev && prev.id === id ? { ...prev, status: newStatus } : prev));
  }

  return (
    <>
      <div className={`mx-auto flex max-w-[1400px] mt-[-20px] flex-col gap-4 p-4 sm:gap-5 sm:p-6 ${selectedEnquiry ? 'blur-sm' : ''}`}>
        
        {/* Title Added Here - Customized strictly for mobile */}
        <h1 className="text-2xl font-bold tracking-tight text-[#031b5d] leading-snug sm:hidden">
  Enquiry- Premium Internship <br />
  Program
</h1>

        <StatsOverview stats={stats} />

        <div className="flex flex-col gap-3.5 rounded-lg border border-gray-200 bg-white p-3.5 shadow-sm sm:gap-4 sm:rounded-xl sm:p-5">
          <TableToolbar
            searchTerm={searchTerm}
            onSearchChange={handleSearchChange}
            statusValue={statusValue}
            onStatusChange={handleStatusChange}
            onExport={handleExport}
          />

          <EnquiryTable enquiries={pageEnquiries} onViewProfile={handleViewProfile} />

          <CommonPagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={totalItems}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            rowsPerPage={rowsPerPage}
            onPageChange={setCurrentPage}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </div>
      </div>

      {selectedEnquiry && (
        <EnquiryDetailsModal
          enquiry={selectedEnquiry}
          onClose={handleCloseModal}
          onStatusChange={handleStatusUpdate}
        />
      )}
    </>
  );
}