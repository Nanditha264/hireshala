import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import ViewInternshipModal from './ViewInternshipModal';
import StatusFilterDropdown from '../../../../components/admin/common/StatusFilterDropdown';

const STATUS_OPTIONS = [
    { label: "ALL", value: "All", color: "text-[#18253A]" },
    { label: "Pending", value: "Pending", color: "text-[#EA580C]" },
    { label: "Live", value: "Live", color: "text-[#16A34A]" },
    { label: "Deleted", value: "Deleted", color: "text-[#DC2626]" },
];

const InternshipTable = ({ internships = [], onStatusChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [modeFilter, setModeFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [selectedInternship, setSelectedInternship] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mouse drag-to-scroll state for responsive/mobile testing & trackpad
    const tableScrollRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const slider = tableScrollRef.current;
        if (!slider) return;

        let isDown = false;
        let startXCoord = 0;
        let scrollLeftCoord = 0;

        const handleMouseDown = (e) => {
            if (e.button !== 0) return;
            if (e.target.closest('button, select, input, a')) return;
            isDown = true;
            setIsDragging(true);
            const rect = slider.getBoundingClientRect();
            startXCoord = e.clientX - rect.left;
            scrollLeftCoord = slider.scrollLeft;
        };

        const handleMouseMove = (e) => {
            if (!isDown) return;
            e.preventDefault();
            const rect = slider.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const walk = (x - startXCoord) * 1.5;
            slider.scrollLeft = scrollLeftCoord - walk;
        };

        const handleMouseUp = () => {
            isDown = false;
            setIsDragging(false);
        };

        slider.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            slider.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    const filteredInternships = internships.filter(item => {
        const query = searchTerm.toLowerCase();
        const title = (item.title || item.internshipTitle || '').toLowerCase();
        const company = (item.company || item.companyName || '').toLowerCase();
        const dept = (item.department || item.category || '').toLowerCase();
        const loc = (item.location || '').toLowerCase();
        const status = (item.status || '').toLowerCase();
        const skillsMatch = Array.isArray(item.skills) 
            ? item.skills.some(s => s.toLowerCase().includes(query)) 
            : (typeof item.skills === 'string' && item.skills.toLowerCase().includes(query));
        
        const matchesSearch = 
            title.includes(query) || 
            company.includes(query) ||
            dept.includes(query) ||
            loc.includes(query) ||
            skillsMatch ||
            status.includes(query);
        
        const matchesStatus = statusFilter === 'All' || status === statusFilter.toLowerCase();
        const currentMode = (item.mode || item.workMode || '').toLowerCase();
        const matchesMode = modeFilter === 'All' || currentMode === modeFilter.toLowerCase();
        
        return matchesSearch && matchesStatus && matchesMode;
    });

    const indexOfLastItem = currentPage * rowsPerPage;
    const indexOfFirstItem = indexOfLastItem - rowsPerPage;
    const currentItems = filteredInternships.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredInternships.length / rowsPerPage) || 1;

    const getStatusStyle = (status) => {
        const s = status.toLowerCase();
        if (s === 'live' || s === 'approved' || s === 'active') return 'text-[#16a34a]';
        if (s === 'pending' || s === 'on hold' || s === 'expiring') return 'text-[#ea580c]';
        if (s === 'deleted' || s === 'closed' || s === 'rejected') return 'text-[#dc2626]';
        return 'text-slate-600';
    };

    const handleViewDetails = (item) => {
        setSelectedInternship(item);
        setIsModalOpen(true);
    };

    const handleModalStatusChange = (id, newStatus) => {
        if (onStatusChange) {
            onStatusChange(id, newStatus);
        }
        if (selectedInternship && (selectedInternship.id === id || selectedInternship._id === id)) {
            setSelectedInternship(prev => ({ ...prev, status: newStatus }));
        }
    };

    return (
        <div className="bg-white rounded-2xl p-3.5 sm:p-5 shadow-sm border border-slate-100 mb-8 w-full max-w-full min-w-0">
            {/* Search & Filters Bar */}
            <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 mb-4">
                {/* Search Bar */}
                <div className="flex items-center border border-slate-200 rounded-xl px-4 py-2.5 w-full md:w-[480px] bg-white focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                    <input 
                        type="text" 
                        placeholder="Search by company name, location, job title, skills..."
                        className="border-none outline-none w-full ml-2.5 text-sm text-slate-700 bg-transparent placeholder-slate-400"
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>

                {/* Filters */}
                <div className="flex items-center gap-3 w-full md:w-auto">
                    {/* Status Dropdown */}
                    <StatusFilterDropdown
                        value={statusFilter}
                        onChange={(val) => {
                            setStatusFilter(val);
                            setCurrentPage(1);
                        }}
                        options={STATUS_OPTIONS}
                    />

                    {/* Work Mode Dropdown */}
                    <div className="relative flex-1 md:flex-none">
                        <select 
                            className="w-full appearance-none pl-4 pr-9 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors outline-none focus:border-blue-500 cursor-pointer md:min-w-[135px]"
                            value={modeFilter}
                            onChange={(e) => {
                                setModeFilter(e.target.value);
                                setCurrentPage(1);
                            }}
                        >
                            <option value="All">Work Mode</option>
                            <option value="Remote">Remote</option>
                            <option value="Hybrid">Hybrid</option>
                            <option value="Onsite">Onsite</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* Table Scrollable Container with Native Touch & Mouse Drag Support */}
            <section 
                ref={tableScrollRef}
                aria-label="Internships table"
                tabIndex={0}
                className={`w-full max-w-full overflow-x-auto touch-pan-x custom-scrollbar pb-2 outline-none ${
                    isDragging ? 'cursor-grabbing select-none' : 'cursor-grab sm:cursor-auto'
                }`}
                style={{ 
                    WebkitOverflowScrolling: 'touch',
                    scrollbarWidth: 'thin',
                }}
            >
                <table className="w-full min-w-[850px] border-collapse select-text">
                    <thead>
                        <tr className="border-b border-slate-200 select-none">
                                <th className="px-3 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    S NO
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    INTERNSHIP TITLE
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    COMPANY
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    DURATION
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    MODE
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    STIPEND
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    POSTED DATE
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-center">
                                    APPLICATION
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-left">
                                    STATUS
                                </th>
                                <th className="px-4 py-3 text-xs font-bold text-slate-500 tracking-wider whitespace-nowrap text-center">
                                    ACTIONS
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white">
                            {currentItems.length === 0 ? (
                                <tr>
                                    <td colSpan={10} className="text-center py-10 text-slate-400 text-sm">
                                        No internships found matching your search and filter criteria.
                                    </td>
                                </tr>
                            ) : (
                                currentItems.map((item, index) => {
                                    const itemId = item.id || item._id || `${item.company || 'comp'}-${item.title || 'intern'}-${indexOfFirstItem + index}`;
                                    const title = item.title || item.internshipTitle || 'Untitled Internship';
                                    const department = item.department || item.category || 'General';
                                    const company = item.company || item.companyName || 'Company';
                                    const duration = item.duration || 'N/A';
                                    const mode = item.mode || item.workMode || 'Remote';
                                    const stipend = item.stipend || item.salary || 'Unpaid';
                                    const postedDate = item.postedDate || (item.createdAt ? new Date(item.createdAt).toISOString().split('T')[0] : 'Recent');
                                    const applicationCount = item.application ?? item.applications ?? item.applicantsCount ?? 0;
                                    const status = item.status || 'Live';

                                    return (
                                        <tr 
                                            key={itemId} 
                                            className="hover:bg-slate-50/70 transition-colors border-b border-slate-100 last:border-b-0"
                                        >
                                            <td className="px-3 py-3.5 whitespace-nowrap text-sm text-slate-500">
                                                {indexOfFirstItem + index + 1}
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-slate-800 leading-snug">
                                                        {title}
                                                    </span>
                                                    <span className="text-xs text-slate-400 font-normal mt-0.5">
                                                        {department}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap text-sm text-slate-700 font-medium">
                                                {company}
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap text-sm text-slate-600">
                                                {duration}
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap">
                                                <span className="bg-[#EEF4FF] text-[#2563EB] border border-[#BFDBFE] px-3 py-0.5 rounded-full text-xs font-medium inline-block">
                                                    {mode}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap text-sm font-bold text-slate-900">
                                                {stipend}
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap text-sm text-slate-600">
                                                {postedDate}
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap text-sm text-slate-600 text-center font-medium">
                                                {applicationCount}
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap text-sm font-bold">
                                                <span className={getStatusStyle(status)}>
                                                    {status}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5 whitespace-nowrap text-center">
                                                <button 
                                                    onClick={() => handleViewDetails(item)}
                                                    className="text-white px-6 py-1.5 rounded-md text-xs font-medium transition-colors hover:opacity-90 min-w-[76px] cursor-pointer shadow-xs"
                                                    style={{ background: 'linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)' }}
                                                >
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
            </section>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-4 mt-2 border-t border-slate-100">
                <div className="text-xs sm:text-sm text-slate-500">
                    Showing {filteredInternships.length === 0 ? 0 : indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredInternships.length)} of {filteredInternships.length} sessions.
                </div>
                
                <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6 w-full sm:w-auto mt-2 sm:mt-0">
                    <div className="flex items-center gap-1.5 overflow-x-auto">
                        <button 
                            className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed shrink-0 transition-colors"
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            aria-label="Previous page"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        
                        {Array.from({ length: totalPages }, (_, i) => {
                            const pageNumber = i + 1;
                            if (
                                pageNumber === 1 || 
                                pageNumber === totalPages || 
                                (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                            ) {
                                return (
                                    <button 
                                        key={`page-btn-${pageNumber}`} 
                                        className={`w-8 h-8 flex items-center justify-center rounded-lg border text-sm font-medium shrink-0 transition-colors
                                            ${currentPage === pageNumber 
                                                ? 'bg-blue-600 text-white border-blue-600 font-semibold shadow-xs' 
                                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                                        onClick={() => setCurrentPage(pageNumber)}
                                    >
                                        {pageNumber}
                                    </button>
                                );
                            } else if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
                                return <span key={`page-ellipsis-${pageNumber}`} className="w-8 text-center text-slate-400 shrink-0">...</span>;
                            }
                            return null;
                        })}

                        <button 
                            className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed shrink-0 transition-colors"
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === 0 || currentPage === totalPages}
                            aria-label="Next page"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 shrink-0">
                        <span className="whitespace-nowrap">Rows per page:</span>
                        <div className="relative">
                            <select 
                                className="appearance-none border border-slate-200 rounded-lg pl-3 pr-8 py-1.5 bg-white outline-none focus:border-blue-500 cursor-pointer text-slate-700 font-medium text-xs sm:text-sm"
                                value={rowsPerPage}
                                onChange={(e) => {
                                    setRowsPerPage(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                            >
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                                <option value={50}>50</option>
                            </select>
                            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* View Modal */}
            <ViewInternshipModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                internship={selectedInternship}
                onStatusChange={handleModalStatusChange}
            />
        </div>
    );
};

export default InternshipTable;
