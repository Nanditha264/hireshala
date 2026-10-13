import { memo } from 'react';
import { RecruiterStatsCards } from "../../common";

const CommunicationStats = ({ ticketStats, filterStatus, setFilterStatus }) => {
    const totalCount = ticketStats?.total || 0;
    const openCount = ticketStats?.open || 0;
    const resolvedCount = ticketStats?.resolved || 0;
    const pendingCount = ticketStats?.pending || 0;

    const cards = [
        {
            id: 'All',
            label: 'Total Tickets',
            value: String(totalCount).padStart(2, '0'),
        },
        {
            id: 'Open',
            label: 'Open Tickets',
            value: String(openCount).padStart(2, '0'),
        },
        {
            id: 'Resolved',
            label: 'Resolved Tickets',
            value: String(resolvedCount).padStart(2, '0'),
        },
        {
            id: 'Pending',
            label: 'Pending Tickets',
            value: String(pendingCount).padStart(2, '0'),
        },
    ];

    return (
        <RecruiterStatsCards
            cards={cards}
            activeId={filterStatus}
            onSelect={(id) => setFilterStatus(id)}
            gridColsClass="grid-cols-2 lg:grid-cols-4"
        />
    );
};

export default memo(CommunicationStats);
