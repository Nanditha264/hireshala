import React, { useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, ChevronUp, X } from 'lucide-react';

export default function CommunicationHeader({
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    getStatusColor,
    showTitle = true
}) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown on click outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Custom text styles for status options matching image 100%
    const getOptionStyle = (value) => {
        switch (value) {
            case 'All': return 'text-slate-900 font-bold';
            case 'Open': return 'text-[#635BFF] font-medium';
            case 'Pending': return 'text-[#E05600] font-medium';
            case 'Resolved': return 'text-[#16A34A] font-medium';
            default: return 'text-slate-700 font-medium';
        }
    };

    return (
        <div className="flex flex-col gap-4">
            {showTitle && (
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Communication Logs</h1>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">View and track all your support tickets and communications.</p>
                </div>
            )}

            {/* Search Bar and Status Filter in 1 Row on Mobile & Desktop */}
            <div className="flex flex-row items-center gap-2 sm:gap-3 w-full">
                {/* Search Bar */}
                <div className="relative flex-1 min-w-0">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by ticket ID, subject"
                        className="w-full pl-9 pr-7 sm:pr-8 py-2.5 sm:py-2 border border-gray-200 rounded-xl sm:rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm bg-white text-gray-800 placeholder:text-gray-400"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>

                {/* Custom Status Dropdown */}
                <div className="relative shrink-0" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center justify-between gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 sm:py-2 bg-white border border-gray-200 rounded-xl sm:rounded-lg hover:bg-gray-50 text-xs sm:text-sm font-semibold text-slate-700 shadow-sm transition-all"
                    >
                        <div className="flex items-center gap-1">
                            <span className="text-slate-700">Status</span>
                            {filterStatus !== 'All' && (
                                <span className={`font-bold ${getStatusColor(filterStatus)}`}>
                                    ({filterStatus})
                                </span>
                            )}
                        </div>
                        <ChevronDown className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-600 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Custom Status Popup Menu */}
                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-48 sm:w-56 bg-white border-2 border-[#2C3345] rounded-2xl shadow-2xl z-30 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                            {/* Header Section */}
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#2C3345]">
                                <ChevronUp className="w-4 h-4 text-slate-500 stroke-[2.5]" />
                                <span className="text-slate-800 font-semibold text-sm sm:text-base">Status</span>
                            </div>

                            {/* Options List */}
                            <div className="py-3 px-5 space-y-3">
                                {[
                                    { label: 'ALL', value: 'All' },
                                    { label: 'Open', value: 'Open' },
                                    { label: 'Pending', value: 'Pending' },
                                    { label: 'Resolved', value: 'Resolved' }
                                ].map((item) => (
                                    <button
                                        type="button"
                                        key={item.value}
                                        onClick={() => {
                                            setFilterStatus(item.value);
                                            setIsDropdownOpen(false);
                                        }}
                                        className={`w-full text-left text-xs sm:text-sm transition-opacity hover:opacity-80 block ${getOptionStyle(item.value)}`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
