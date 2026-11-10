
import { FileText, ChevronLeft, ChevronRight, ChevronDown, X } from 'lucide-react';

export default function CommunicationTable({
    paginatedTickets,
    filteredTickets,
    setSelectedTicket,
    filterStatus,
    setFilterStatus,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    setItemsPerPage,
    totalPages,
    startIndex,
    totalTickets,
    getStatusColor,
    loading = false,
}) {
    // Page number generator for pagination bar
    const getPageNumbers = (current, total) => {
        if (total <= 5) {
            return Array.from({ length: total }, (_, i) => i + 1);
        }
        if (current <= 3) {
            return [1, 2, 3, 4, '...', total];
        }
        if (current >= total - 2) {
            return [1, '...', total - 3, total - 2, total - 1, total];
        }
        return [1, '...', current - 1, current, current + 1, '...', total];
    };

    return (
        <div className="space-y-4">
            {/* Active Filter Indicator Badge */}
            {filterStatus !== 'All' && (
                <div className="flex items-center gap-2 text-sm text-gray-600 bg-white px-4 py-2 rounded-lg border border-gray-200 w-fit">
                    <span>Filtered by status:</span>
                    <span className={`font-semibold ${getStatusColor(filterStatus)}`}>{filterStatus}</span>
                    <button
                        onClick={() => setFilterStatus('All')}
                        className="ml-2 p-0.5 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
                        title="Clear status filter"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                </div>
            )}

            {/* TICKETS TABLE */}
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-auto max-h-[50vh] sm:max-h-none">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-500 font-semibold border-b border-gray-200 uppercase text-xs sticky top-0 z-10">
                            <tr>
                                <th className="px-6 py-4 bg-gray-50">Ticket ID</th>
                                <th className="px-6 py-4 bg-gray-50">Subject</th>
                                <th className="px-6 py-4 bg-gray-50">Category</th>
                                <th className="px-6 py-4 text-center bg-gray-50">Status</th>
                                <th className="px-6 py-4 bg-gray-50">Last Updated</th>
                                <th className="px-6 py-4 bg-gray-50">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {loading ? (
                                [1, 2, 3].map((i) => (
                                    <tr key={`skeleton-${i}`} className="h-12 animate-pulse">
                                        <td colSpan={6} className="px-6 py-4">
                                            <div className="h-4 bg-slate-100 rounded w-full" />
                                        </td>
                                    </tr>
                                ))
                            ) : paginatedTickets.map((ticket) => (
                                <tr key={ticket.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-3.5 whitespace-nowrap">
                                        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium border border-blue-200/80">
                                            {ticket.id}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3.5 max-w-xs">
                                        <p className="font-medium text-slate-900 truncate">{ticket.subject}</p>
                                        <p className="text-slate-400 truncate mt-0.5 text-xs">{ticket.desc}</p>
                                    </td>
                                    <td className="px-6 py-3.5 whitespace-nowrap text-slate-700 text-xs">{ticket.category}</td>
                                    <td className="px-6 py-3.5 whitespace-nowrap font-medium text-center text-xs">
                                        <div className="flex items-center justify-center gap-1.5">
                                            <span className={`w-2 h-2 rounded-full ${
                                                ticket.status.toLowerCase() === 'open' ? 'bg-blue-500' :
                                                ticket.status.toLowerCase() === 'resolved' ? 'bg-green-500' :
                                                ticket.status.toLowerCase() === 'pending' ? 'bg-orange-500' : 'bg-gray-500'
                                            }`}></span>
                                            <span className={getStatusColor(ticket.status)}>{ticket.status.toUpperCase()}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-3.5 whitespace-nowrap">
                                        <p className="text-slate-900 font-medium text-xs">{ticket.date}</p>
                                        <p className="text-slate-400 text-xs mt-0.5">{ticket.time} by {ticket.author}</p>
                                    </td>
                                    <td className="px-6 py-3.5 whitespace-nowrap">
                                        <button
                                            onClick={() => setSelectedTicket(ticket)}
                                            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
                                        >
                                            View Logs
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {!loading && filteredTickets.length === 0 && (
                        <div className="p-12 text-center text-gray-500 flex flex-col items-center gap-2">
                            <FileText className="w-10 h-10 text-gray-300" />
                            <p className="font-medium text-gray-700">No tickets found</p>
                            <p className="text-xs text-gray-400">Try selecting a different status or clearing your search query.</p>
                            <button
                                onClick={() => { setFilterStatus('All'); setSearchQuery(''); }}
                                className="mt-2 text-xs font-semibold text-blue-600 hover:text-blue-700 underline"
                            >
                                Reset Filters
                            </button>
                        </div>
                    )}
                </div>

                {/* Pagination Footer */}
                <div className="border-t border-gray-200 px-4 py-2.5 sm:px-6 sm:py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-xs text-gray-500 bg-white">
                    <div className="text-gray-500 font-medium">
                        Showing <span className="font-semibold text-gray-900">
    {totalTickets === 0 ? 0 : startIndex + 1}
</span>{" "}
to{" "}
<span className="font-semibold text-gray-900">
    {Math.min(startIndex + paginatedTickets.length, totalTickets)}
</span>{" "}
of{" "}
<span className="font-semibold text-gray-900">
    {totalTickets}
</span>{" "}
Tickets
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
                        {/* Page Controls */}
                        <div className="flex items-center gap-1 sm:gap-1.5">
                            {/* Previous Button */}
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                title="Previous Page"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            {/* Page Numbers */}
                            {getPageNumbers(currentPage, totalPages).map((page, index) => {
                                if (page === '...') {
                                    return (
                                        <span key={`ellipsis-${index}`} className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-gray-400 text-xs font-medium select-none">
                                            ...
                                        </span>
                                    );
                                }

                                const isActive = currentPage === page;
                                return (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-xs font-semibold rounded-lg transition-all ${
                                            isActive
                                                ? 'bg-blue-600 text-white shadow-sm'
                                                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                                        }`}
                                    >
                                        {page}
                                    </button>
                                );
                            })}

                            {/* Next Button */}
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages || totalPages === 0}
                                className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center text-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                title="Next Page"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Rows per page dropdown */}
                        <div className="hidden sm:flex items-center gap-2.5 ml-2">
                            <span className="text-gray-500 font-medium">Rows per page</span>
                            <div className="relative">
                                <select
                                    value={itemsPerPage}
                                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                                    className="appearance-none bg-white border border-gray-200 text-gray-800 font-semibold text-xs rounded-lg pl-3 pr-7 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer shadow-sm"
                                >
                                    <option value={5}>5</option>
                                    <option value={10}>10</option>
                                    <option value={20}>20</option>
                                    <option value={50}>50</option>
                                </select>
                                <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
