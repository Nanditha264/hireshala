import React, { useState } from 'react';
import { jobsData } from './mock.js';
import { Search, Plus, Download, ChevronDown } from 'lucide-react';
import JobDetailsModal from './JobDetailsModal';
import StatusFilterDropdown from '../../../../components/admin/common/StatusFilterDropdown';

const STATUS_OPTIONS = [
    { label: "ALL", value: "All", color: "text-[#18253A]" },
    { label: "Pending", value: "Pending", color: "text-[#EA580C]" },
    { label: "Live", value: "Live", color: "text-[#16A34A]" },
    { label: "Closed", value: "Closed", color: "text-[#DC2626]" },
];

const JobsTable = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [selectedJob, setSelectedJob] = useState(null);
    const [isExporting, setIsExporting] = useState(false);

    const filteredJobs = (jobsData || []).filter(job => {
        if (!job) return false;
        const query = (searchTerm || '').toLowerCase();
        const title = (job.jobTitle || '').toLowerCase();
        const company = (job.company || '').toLowerCase();
        const status = (job.status || '').toLowerCase();

        const matchesSearch = title.includes(query) ||
            company.includes(query) ||
            status.includes(query);

        const matchesStatus = statusFilter === 'All' || status === statusFilter.toLowerCase();

        return matchesSearch && matchesStatus;
    });

    const indexOfLastJob = currentPage * rowsPerPage;
    const indexOfFirstJob = indexOfLastJob - rowsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
    const totalPages = Math.max(1, Math.ceil(filteredJobs.length / rowsPerPage) || 1);

    const handleExport = () => {
        setIsExporting(true);

        // Small delay to show the loading state
        setTimeout(() => {
            const headers = ['JOB ID', 'JOB TITLE', 'COMPANY', 'MODE', 'EXPERIENCE', 'PACKAGE', 'POSTED DATE', 'APPLICATIONS', 'STATUS'];

            const csvRows = filteredJobs.map(job => [
                job.job_id,
                `"${job.jobTitle}"`,
                `"${job.company}"`,
                job.mode,
                `"${job.experience}"`,
                `"${job.package}"`,
                job.postedDate,
                job.application,
                job.status
            ].join(','));

            const csvContent = [headers.join(','), ...csvRows].join('\n');
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'filtered_jobs.csv');
            document.body.appendChild(link);
            link.click();
            link.remove();

            setIsExporting(false);
        }, 800);
    };

    const getStatusStyle = (status) => {
        if (status === 'Live') return 'text-green-600';
        if (status === 'Pending') return 'text-orange-500';
        if (status === 'Delete' || status === 'Closed') return 'text-red-600';
        return '';
    };

    const getModeStyle = (mode) => {
        const modeLower = mode.toLowerCase();
        if (modeLower === 'remote') return 'bg-blue-50 text-blue-600 border border-blue-200';
        if (modeLower === 'hybrid') return 'bg-green-50 text-green-600 border border-green-200';
        if (modeLower === 'onsite') return 'bg-yellow-50 text-yellow-600 border border-yellow-200';
        return '';
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100">
            {/* Header Actions */}
            <div className="flex flex-col xl:flex-row justify-between items-stretch xl:items-center gap-3 p-3 sm:p-4 border-b border-slate-50">
                {/* Search Input - Dynamically expands to fill available space */}
                <div className="flex-1 flex items-center h-10 border border-slate-200 rounded-xl px-4 bg-white focus-within:ring-1 focus-within:ring-slate-300 transition-all">
                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                        type="text"
                        placeholder="Search by company name, job title, status...."
                        className="border-none outline-none w-full ml-2 text-sm text-slate-700 bg-transparent placeholder-slate-400"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Control Buttons */}
                <div className="flex flex-row items-center gap-2 rounded-xl sm:gap-3 w-full xl:w-auto shrink-0">
                    <StatusFilterDropdown
                        value={statusFilter}
                        onChange={(val) => {
                            setStatusFilter(val);
                            setCurrentPage(1);
                        }}
                        options={STATUS_OPTIONS}
                        allLabel="Status"
                        className="h-10"
                    />
                    <button className="flex-1 xl:flex-none flex items-center justify-center gap-2 h-10 px-4 bg-white border border-slate-200 text-blue-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors shrink-0">
                        <Plus className="w-4 h-4" /> Add
                    </button>
                    <button
                        className={`flex-1 xl:flex-none flex items-center justify-center gap-2 h-10 px-4 bg-blue-50 border border-blue-200 text-blue-600 rounded-xl text-sm font-semibold transition-colors shrink-0 ${
                            isExporting ? 'opacity-70 cursor-not-allowed' : 'hover:border-blue-600'
                        }`}
                        onClick={handleExport}
                        disabled={isExporting}
                    >
                        {isExporting ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Exporting...
                            </>
                        ) : (
                            <>
                                <Download className="w-4 h-4" /> Export
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="w-full overflow-x-auto">
                <div className="inline-block min-w-full align-middle">
                    <table className="min-w-full border-collapse">
                        <thead className='border-b border-gray-100 bg-gray-50 '>
                            <tr>
                                {['S.NO', 'JOB TITLE', 'COMPANY', 'MODE', 'EXPERIENCE', 'PACKAGE', 'POSTED DATE', 'APPLICATION', 'STATUS', 'ACTIONS'].map((heading, index) => {
                                    let paddingClass = 'px-3 sm:px-4';
                                    if (index === 0) {
                                        paddingClass = 'pl-4 sm:pl-5 pr-3';
                                    } else if (index === 9) {
                                        paddingClass = 'pr-4 sm:pr-5 pl-3';
                                    }

                                    return (
                                        <th key={heading} className={`py-3 text-xs text-gray-600 font-semibold tracking-wide whitespace-nowrap border-b border-gray-100 ${heading === 'APPLICATION' ? 'text-center' : 'text-left'} ${paddingClass}`}>
                                            {heading}
                                        </th>
                                    );
                                })}
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {currentJobs.map((job) => (
                                <tr key={job.job_id} className="border-b border-gray-100 last:border-b-0">
                                    <td className="py-2.5 whitespace-nowrap text-[13px] text-gray-600 pl-4 sm:pl-5 pr-3">{job.job_id}</td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-[15px] font-semibold text-gray-800">{job.jobTitle}</td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-[14px]  font-semibold text-gray-600">{job.company}</td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-xs">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${getModeStyle(job.mode || '')}`}>
                                            {job.mode ? job.mode.charAt(0).toUpperCase() + job.mode.slice(1) : 'Remote'}
                                        </span>
                                    </td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-[14px] text-gray-600">{job.experience}</td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-[13px] text-gray-600">{job.package}</td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-[13px] text-gray-600">{job.postedDate}</td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-[13px] text-gray-600 text-center">{job.application}</td>
                                    <td className="px-3 sm:px-4 py-2.5 whitespace-nowrap text-xs">
                                        <span className={`font-semibold text-xs ${getStatusStyle(job.status)}`}>{job.status}</span>
                                    </td>
                                    <td className="py-2.5 whitespace-nowrap text-sm pr-4 sm:pr-5 pl-3">
                                        <button 
                                            className="text-white px-6 py-1.5 rounded-xl text-xs font-medium transition-colors hover:opacity-90 min-w-[80px]"
                                            style={{ background: 'linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)' }}
                                            onClick={() => setSelectedJob(job)}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 p-3 sm:p-4 border-t border-slate-100 bg-white">
                <div className="text-sm text-slate-500 text-left">
                    Showing {filteredJobs.length === 0 ? 0 : indexOfFirstJob + 1} to {Math.min(indexOfLastJob, filteredJobs.length)} of {filteredJobs.length} sessions.
                </div>

                <div className="flex flex-row items-center justify-between sm:justify-end gap-4 w-full sm:w-auto">
                    <div className="flex items-center gap-1 sm:gap-2">
                        <button
                            className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 font-medium"
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                        >
                            &lt;
                        </button>

                        {[...Array(totalPages)].map((_, i) => {
                            const pageNumber = i + 1;
                            if (
                                pageNumber === 1 ||
                                pageNumber === totalPages ||
                                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                            ) {
                                return (
                                    <button
                                        key={pageNumber}
                                        className={`w-8 h-8 flex items-center justify-center rounded-md border text-sm font-medium shrink-0 transition-colors
                                            ${currentPage === pageNumber
                                                ? 'bg-blue-600 text-white border-blue-600'
                                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                                        onClick={() => setCurrentPage(pageNumber)}
                                    >
                                        {pageNumber}
                                    </button>
                                );
                            } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                                return <span key={`dots-${pageNumber}`} className="w-8 text-center text-slate-400 shrink-0">...</span>;
                            }
                            return null;
                        })}

                        <button
                            className="w-8 h-8 flex items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed shrink-0 font-medium"
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === 0 || currentPage === totalPages}
                        >
                            &gt;
                        </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
                        <span className="hidden sm:inline">Rows per page:</span>
                        <span className="sm:hidden">Rows:</span>
                        <div className="relative">
                            <select
                                className="appearance-none border border-slate-200 rounded-md pl-2 pr-6 sm:pl-3 sm:pr-8 py-1 sm:py-1.5 bg-white outline-none focus:border-slate-300 cursor-pointer text-slate-700 font-medium text-xs sm:text-sm"
                                value={rowsPerPage}
                                onChange={(e) => {
                                    setRowsPerPage(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                            >
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            <JobDetailsModal
                job={selectedJob}
                onClose={() => setSelectedJob(null)}
            />
        </div>
    );
};

export default JobsTable;