import React, { useState, useMemo, useEffect } from 'react';
import { X, ChevronsUpDown, Mail, Phone, GraduationCap, Calendar, Hash } from 'lucide-react';
import toast from 'react-hot-toast';
import CommonPagination from '../../../../components/admin/common/CommonPagination';

export default function ApplicationsModal({ isOpen, onClose, internship }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Standard applicant records with Unique IDs
  const defaultApplicants = useMemo(() => {
    if (!internship) return [];
    if (internship.applicants && internship.applicants.length > 0) {
      return internship.applicants.map((a, i) => ({
        id: a.id || i + 1,
        uniqueId: a.uniqueId || a.applicantId || `USR-10${i + 1}`,
        name: a.name || 'Candidate',
        email: a.email || 'candidate@example.com',
        education: a.education || 'Graduate',
        appStatus: a.appStatus || 'Pending',
        interviewStatus: a.interviewStatus || 'Pending',
        phone: a.phone || '+91 98765 00000',
        appliedDate: a.appliedDate || '28 Oct 2026',
        skills: a.skills || 'JavaScript, React, Tailwind CSS',
      }));
    }

    return [
      {
        id: 1,
        uniqueId: 'USR-101',
        name: 'Aarav Mehta',
        email: 'aarav.mehta@example.com',
        education: 'BCA',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '+91 98765 11223',
        appliedDate: '28 Oct 2026',
        skills: 'React, JavaScript, HTML, CSS',
      },
      {
        id: 2,
        uniqueId: 'USR-102',
        name: 'Ananya Patel',
        email: 'ananya.patel@example.com',
        education: 'B.Tech CSE',
        appStatus: 'Selected',
        interviewStatus: 'Completed',
        phone: '+91 98111 22334',
        appliedDate: '27 Oct 2026',
        skills: 'Frontend Development, TypeScript, Next.js',
      },
      {
        id: 3,
        uniqueId: 'USR-103',
        name: 'Kabir Singh',
        email: 'kabir.singh@example.com',
        education: 'MCA',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '+91 98222 33445',
        appliedDate: '26 Oct 2026',
        skills: 'Full Stack, React, Node.js, MongoDB',
      },
      {
        id: 4,
        uniqueId: 'USR-104',
        name: 'Isha Verma',
        email: 'isha.verma@example.com',
        education: 'B.Tech IT',
        appStatus: 'Rejected',
        interviewStatus: 'Completed',
        phone: '+91 98333 44556',
        appliedDate: '25 Oct 2026',
        skills: 'Web Design, Figma, CSS, Bootstrap',
      },
      {
        id: 5,
        uniqueId: 'USR-105',
        name: 'Rohan Sharma',
        email: 'rohan.sharma@example.com',
        education: 'B.Sc CS',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '+91 98444 55667',
        appliedDate: '25 Oct 2026',
        skills: 'JavaScript, Tailwind CSS, Git',
      },
      {
        id: 6,
        uniqueId: 'USR-106',
        name: 'Sneha Kulkarni',
        email: 'sneha.k@example.com',
        education: 'B.Tech ECE',
        appStatus: 'Selected',
        interviewStatus: 'Completed',
        phone: '+91 98555 66778',
        appliedDate: '24 Oct 2026',
        skills: 'React, Redux, UI/UX Design',
      },
      {
        id: 7,
        uniqueId: 'USR-107',
        name: 'Vikram Malhotra',
        email: 'vikram.m@example.com',
        education: 'BCA',
        appStatus: 'Rejected',
        interviewStatus: 'Completed',
        phone: '+91 98666 77889',
        appliedDate: '23 Oct 2026',
        skills: 'HTML5, CSS3, JavaScript',
      },
      {
        id: 8,
        uniqueId: 'USR-108',
        name: 'Pooja Deshmukh',
        email: 'pooja.d@example.com',
        education: 'MCA',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '+91 98777 88990',
        appliedDate: '22 Oct 2026',
        skills: 'React, Node.js, Express',
      },
      {
        id: 9,
        uniqueId: 'USR-109',
        name: 'Aryan Gupta',
        email: 'aryan.g@example.com',
        education: 'B.Tech CSE',
        appStatus: 'Pending',
        interviewStatus: 'Pending',
        phone: '+91 98888 99001',
        appliedDate: '21 Oct 2026',
        skills: 'Next.js, Tailwind, TypeScript',
      },
      {
        id: 10,
        uniqueId: 'USR-110',
        name: 'Tanvi Joshi',
        email: 'tanvi.j@example.com',
        education: 'B.Sc IT',
        appStatus: 'Selected',
        interviewStatus: 'Completed',
        phone: '+91 98999 00112',
        appliedDate: '20 Oct 2026',
        skills: 'Frontend Development, Vue.js, CSS',
      },
    ];
  }, [internship]);

  const filteredApplicants = useMemo(() => {
    return defaultApplicants.filter((app) => {
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        app.uniqueId?.toLowerCase().includes(q) ||
        app.name.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.education.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'All' ||
        app.appStatus.toLowerCase() === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [defaultApplicants, searchTerm, statusFilter]);

  // Reset page when search or status filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredApplicants.length / rowsPerPage) || 1;
  const paginatedApplicants = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredApplicants.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredApplicants, currentPage, rowsPerPage]);

  if (!isOpen || !internship) return null;

  const title = internship.title || 'Frontend Developer Intern';
  const company = internship.company || 'PixelCraft Technologies';
  const totalCount = internship.activity?.totalApplications ?? defaultApplicants.length;
  const selectedCount = internship.activity?.selected ?? defaultApplicants.filter(a => a.appStatus === 'Selected').length;
  const rejectedCount = internship.activity?.rejected ?? defaultApplicants.filter(a => a.appStatus === 'Rejected').length;
  const pendingCount = internship.activity?.pendingInterview ?? defaultApplicants.filter(a => a.appStatus === 'Pending').length;

  const handleExportCSV = () => {
    if (filteredApplicants.length === 0) {
      toast.error('No candidate applications to export');
      return;
    }

    const headers = [
      'S.No',
      'Unique ID',
      'Candidate Name',
      'Email ID',
      'Education',
      'Application Status',
      'Interview Status',
    ];

    const rows = filteredApplicants.map((a, i) => [
      i + 1,
      `"${a.uniqueId || ''}"`,
      `"${a.name}"`,
      a.email,
      `"${a.education}"`,
      a.appStatus,
      a.interviewStatus,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${title.replace(/\s+/g, '_')}_applications.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success('Applications exported successfully');
  };

  const getAppStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'selected':
        return (
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            Selected
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-rose-50 text-rose-700 border border-rose-200/60">
            Rejected
          </span>
        );
      case 'pending':
      default:
        return (
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-amber-50 text-amber-700 border border-amber-200/60">
            Pending
          </span>
        );
    }
  };

  const getInterviewStatusCell = (status) => {
    if (status?.toLowerCase() === 'completed') {
      return (
        <span className="text-xs font-normal text-slate-600">
          Completed
        </span>
      );
    }
    return (
      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-normal bg-amber-50 text-amber-700 border border-amber-200/60">
        Pending
      </span>
    );
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs font-['Inter',sans-serif] animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-start justify-between gap-3 bg-white shrink-0">
          <div>
            <h3 className="text-lg font-medium text-slate-800 tracking-tight">
              Applications · {title}
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              {company} · {totalCount} applications
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            title="Close"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {/* 4 Application Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Total applications
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {totalCount}
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Selected
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {selectedCount}
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Rejected
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {rejectedCount}
              </div>
            </div>
            <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 sm:p-4 shadow-2xs">
              <span className="text-[11px] font-normal text-slate-400 block mb-1">
                Pending interview
              </span>
              <div className="text-xl sm:text-2xl font-medium text-slate-800">
                {pendingCount}
              </div>
            </div>
          </div>

          {/* Search candidate or email & Status Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex-1 w-full">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search candidate, unique ID or email"
                className="w-full h-9.5 px-3.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-700 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-all font-normal"
              />
            </div>

            <div className="relative w-full sm:w-auto min-w-[140px]">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none h-9.5 pl-3.5 pr-8 text-xs bg-white border border-slate-200 rounded-lg text-slate-600 hover:border-slate-300 focus:outline-none focus:border-blue-500 transition-all cursor-pointer font-normal"
              >
                <option value="All">All statuses</option>
                <option value="Pending">Pending</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
              <ChevronsUpDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Applications Table with Proper Alignment and Light Typography */}
          <div className="overflow-x-auto border border-slate-200/70 rounded-xl bg-white shadow-2xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-3 text-center w-14">S.NO.</th>
                  <th className="py-3 px-3 text-center w-28">UNIQUE ID</th>
                  <th className="py-3 px-3 text-left">CANDIDATE</th>
                  <th className="py-3 px-3 text-left">EMAIL</th>
                  <th className="py-3 px-3 text-left">EDUCATION</th>
                  <th className="py-3 px-3 text-center w-36">APPLICATION STATUS</th>
                  <th className="py-3 px-3 text-center w-36">INTERVIEW STATUS</th>
                  <th className="py-3 px-3 text-center w-28">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {paginatedApplicants.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-8 text-center text-slate-400 text-xs font-normal"
                    >
                      No candidate applications found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  paginatedApplicants.map((app, idx) => {
                    const serialNumber = (currentPage - 1) * rowsPerPage + idx + 1;
                    return (
                      <tr
                        key={app.id || idx}
                        className="hover:bg-slate-50/50 transition-colors"
                      >
                        {/* 1. S.NO. -> text-center */}
                        <td className="py-3 px-3 text-center text-slate-500 text-xs font-normal">
                          {serialNumber}
                        </td>

                        {/* 2. UNIQUE ID -> text-center */}
                        <td className="py-3 px-3 text-center">
                          <span className="inline-block px-2 py-0.5 rounded-md bg-slate-50 text-slate-600 font-mono text-[11px] font-normal border border-slate-200/60">
                            {app.uniqueId}
                          </span>
                        </td>

                        {/* 3. CANDIDATE -> text-left */}
                        <td className="py-3 px-3 text-left font-medium text-slate-700 text-xs">
                          {app.name}
                        </td>

                        {/* 4. EMAIL -> text-left */}
                        <td className="py-3 px-3 text-left text-slate-500 text-xs font-normal">
                          {app.email}
                        </td>

                        {/* 5. EDUCATION -> text-left */}
                        <td className="py-3 px-3 text-left text-slate-500 text-xs font-normal">
                          {app.education}
                        </td>

                        {/* 6. APPLICATION STATUS -> text-center */}
                        <td className="py-3 px-3 text-center">
                          {getAppStatusBadge(app.appStatus)}
                        </td>

                        {/* 7. INTERVIEW STATUS -> text-center */}
                        <td className="py-3 px-3 text-center">
                          {getInterviewStatusCell(app.interviewStatus)}
                        </td>

                        {/* 8. ACTION -> text-center */}
                        <td className="py-3 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => setSelectedCandidate(app)}
                            className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-[11px] font-normal border border-slate-200/60 transition-colors cursor-pointer"
                          >
                            View profile
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>

            {/* Pagination Controls */}
            {filteredApplicants.length > 0 && (
              <CommonPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredApplicants.length}
                rowsPerPage={rowsPerPage}
                pageSizeOptions={[5, 10, 25, 50]}
                onPageChange={setCurrentPage}
                onRowsPerPageChange={(size) => {
                  setRowsPerPage(size);
                  setCurrentPage(1);
                }}
              />
            )}
          </div>

          {/* Sample records note */}
          <p className="text-[11px] text-slate-400 font-normal pt-1">
            Sample candidate records only. Connect backend to show real applicants.
          </p>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-white flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-normal transition-colors cursor-pointer border border-slate-200/60"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium shadow-2xs transition-colors cursor-pointer"
          >
            Export applications
          </button>
        </div>
      </div>

      {/* Candidate Profile Preview Sub-Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 z-70 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs font-['Inter',sans-serif]">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 p-5 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-[#005DF6] flex items-center justify-center font-medium text-sm">
                  {selectedCandidate.name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-medium text-slate-800">
                      {selectedCandidate.name}
                    </h4>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-normal bg-slate-100 text-slate-600 border border-slate-200/60">
                      {selectedCandidate.uniqueId}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-normal">{selectedCandidate.education}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2.5 text-xs border-y border-slate-100 py-3.5">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-normal flex items-center gap-1.5">
                  <Hash size={13} />
                  Unique ID
                </span>
                <span className="font-mono font-normal text-slate-700">{selectedCandidate.uniqueId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-normal flex items-center gap-1.5">
                  <Mail size={13} />
                  Email
                </span>
                <span className="font-normal text-slate-600">{selectedCandidate.email}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-normal flex items-center gap-1.5">
                  <Phone size={13} />
                  Phone
                </span>
                <span className="font-normal text-slate-600">{selectedCandidate.phone || '+91 98765 00000'}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-normal flex items-center gap-1.5">
                  <GraduationCap size={13} />
                  Education
                </span>
                <span className="font-normal text-slate-600">{selectedCandidate.education}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-normal flex items-center gap-1.5">
                  <Calendar size={13} />
                  Applied Date
                </span>
                <span className="font-normal text-slate-600">{selectedCandidate.appliedDate || '28 Oct 2026'}</span>
              </div>
              <div className="flex justify-between items-center pt-1 border-t border-slate-100">
                <span className="text-slate-400 font-normal">Application Status</span>
                <span>{getAppStatusBadge(selectedCandidate.appStatus)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 font-normal">Interview Status</span>
                <span>{getInterviewStatusCell(selectedCandidate.interviewStatus)}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                className="px-3.5 py-1.5 text-xs font-normal rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer border border-slate-200/60"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
