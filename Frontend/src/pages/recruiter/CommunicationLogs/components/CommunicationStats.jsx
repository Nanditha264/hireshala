import React, { memo } from 'react';

function StatCard({ title, count, isActive, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`bg-white rounded-xl border p-3.5 sm:p-4 shadow-2xs flex flex-col justify-between h-[90px] relative overflow-hidden group cursor-pointer text-left transition-all ${
                isActive ? 'border-blue-500 ring-1 ring-blue-500/20' : 'border-slate-200/90 hover:border-blue-200 hover:shadow-xs'
            }`}
        >
            <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 text-xs font-semibold tracking-wide truncate">
                    {title}
                </span>
            </div>

            <div className="flex items-end justify-between gap-2">
                <span className="text-2xl font-medium text-slate-900 tracking-tight leading-none">
                    {String(count).padStart(2, '0')}
                </span>
            </div>
        </button>
    );
}

const CommunicationStats = ({ ticketStats, filterStatus, setFilterStatus }) => {
    const totalCount = ticketStats?.total || 0;
    const openCount = ticketStats?.open || 0;
    const resolvedCount = ticketStats?.resolved || 0;
    const pendingCount = ticketStats?.pending || 0;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 md:gap-5 w-full">
            <StatCard
                title="Total Tickets"
                count={totalCount}
                isActive={filterStatus === 'All'}
                onClick={() => setFilterStatus('All')}
            />
            <StatCard
                title="Open Tickets"
                count={openCount}
                isActive={filterStatus === 'Open'}
                onClick={() => setFilterStatus('Open')}
            />
            <StatCard
                title="Resolved Tickets"
                count={resolvedCount}
                isActive={filterStatus === 'Resolved'}
                onClick={() => setFilterStatus('Resolved')}
            />
            <StatCard
                title="Pending Tickets"
                count={pendingCount}
                isActive={filterStatus === 'Pending'}
                onClick={() => setFilterStatus('Pending')}
            />
        </div>
    );
};

export default memo(CommunicationStats);
