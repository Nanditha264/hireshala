import { useState, useRef } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import dateIcon from '../../../../assets/webp/date_icon.webp';

const FilterSection = ({ searchQuery, setSearchQuery, statusFilter, setStatusFilter, dateFilter, setDateFilter }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dateInputRef = useRef(null);

    const handleOpenCalendar = () => {
        if (dateInputRef.current) {
            if (typeof dateInputRef.current.showPicker === 'function') {
                dateInputRef.current.showPicker();
            } else {
                dateInputRef.current.focus();
            }
        }
    };

    return (
        <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by candidate name and position ... "
                    className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-[14px] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
            </div>
            <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:flex-none">
                    <button
                        type='button'
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full md:w-auto flex items-center justify-between gap-6 text-white px-5 py-3 rounded-xl font-medium text-[14px] transition-opacity hover:opacity-90"
                        style={{ background: 'linear-gradient(180deg, #003996 0%, #005DF6 100%)' }}
                    >
                        {statusFilter}
                        <ChevronDown size={18} />
                    </button>
                    {isDropdownOpen && (
                        <div className="absolute top-full right-0 mt-2 w-full min-w-[140px] bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-2">
                            {['All', 'Completed', 'Upcoming', 'Missed', 'Cancelled'].map(status => (
                                <button
                                    type='button'
                                    key={status}
                                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-[#0165FF]"
                                    onClick={() => {
                                        setStatusFilter(status);
                                        setIsDropdownOpen(false);
                                    }}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div className="relative">
                    <button
                        type='button'
                        onClick={handleOpenCalendar} className="flex items-center justify-center shrink-0 hover:opacity-80 transition-opacity">
                        <img src={dateIcon} alt="Date Filter" className="w-12 h-12 object-contain" />
                    </button>
                    <input
                        type="date"
                        ref={dateInputRef}
                        value={dateFilter || ''}
                        onChange={(e) => setDateFilter(e.target.value)}
                        style={{ right: '40px' }}
                        className="absolute top-1/2 -translate-y-1/2 opacity-0 w-0 h-0 pointer-events-none"
                    />
                </div>
            </div>
        </div>
    );
};

export default FilterSection;
