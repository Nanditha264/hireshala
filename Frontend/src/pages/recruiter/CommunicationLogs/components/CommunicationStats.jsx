import React from 'react';
import { Ticket, CheckCircle, Clock } from 'lucide-react';

function StatCard({ icon, title, count, bg, isActive, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="bg-white p-3 sm:py-5 sm:px-5 rounded-2xl border border-gray-200 hover:border-blue-500 hover:ring-2 hover:ring-blue-500/20 transition-all duration-200 flex items-center gap-3 sm:gap-4 text-left w-full cursor-pointer min-h-[84px] sm:min-h-[104px] shadow-sm hover:shadow-md"
        >
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl sm:rounded-full flex items-center justify-center ${bg} shrink-0`}>
                {icon}
            </div>
            <div className="min-w-0 flex-1">
                <p className={`text-gray-400 font-bold uppercase leading-tight ${
                    title.length > 10
                        ? 'text-[9px] sm:text-xs tracking-tight sm:tracking-wider whitespace-normal'
                        : 'text-[10px] sm:text-xs tracking-wider truncate'
                }`}>
                    {title}
                </p>
                <h3 className="text-lg sm:text-2xl font-bold text-gray-900 mt-0.5">{String(count).padStart(2, '0')}</h3>
            </div>
        </button>
    );
}

export default function CommunicationStats({ tickets, ticketStats ,filterStatus, setFilterStatus }) {
  const totalCount = ticketStats?.total || 0;
const openCount = ticketStats?.open || 0;
const resolvedCount = ticketStats?.resolved || 0;
const pendingCount = ticketStats?.pending || 0;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <StatCard
                icon={<Ticket className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />}
                title="TOTAL TICKETS"
                count={totalCount}
                bg="bg-blue-50"
                isActive={filterStatus === 'All'}
                onClick={() => setFilterStatus('All')}
            />
            <StatCard
                icon={<div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-blue-500" />}
                title="OPEN"
                count={openCount}
                bg="bg-blue-100"
                isActive={filterStatus === 'Open'}
                onClick={() => setFilterStatus('Open')}
            />
            <StatCard
                icon={<CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" />}
                title="RESOLVED"
                count={resolvedCount}
                bg="bg-green-50"
                isActive={filterStatus === 'Resolved'}
                onClick={() => setFilterStatus('Resolved')}
            />
            <StatCard
                icon={<Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />}
                title="PENDING"
                count={pendingCount}
                bg="bg-orange-50"
                isActive={filterStatus === 'Pending'}
                onClick={() => setFilterStatus('Pending')}
            />
        </div>
    );
}
