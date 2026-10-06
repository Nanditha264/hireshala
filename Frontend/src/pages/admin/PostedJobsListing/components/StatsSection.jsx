import React, { useMemo } from 'react';
import StatsCard from './StatsCard';
import { FileText, CheckCircle, Hourglass, XCircle } from 'lucide-react';
import { jobsData } from './mock.js';

const StatsSection = () => {
    const statsData = useMemo(() => {
        const totalJobs = jobsData.length;
        const approved = jobsData.filter(job => job.status === 'Live').length;
        const pending = jobsData.filter(job => job.status === 'Pending').length;
        const rejected = jobsData.filter(job => job.status === 'Closed' || job.status === 'Delete').length;

        return [
            {
                title: "Total Job Posted",
                count: totalJobs,
                icon: <FileText className="w-6 h-6 sm:w-7 sm:h-7" />,
                bgColor: "#f0f4fc",
                textColor: "#2b348a",
                iconColor: "#4f65c9"
            },
            {
                title: "Approved",
                count: approved,
                icon: <CheckCircle className="w-6 h-6 sm:w-7 sm:h-7" />,
                bgColor: "#f0fdf4",
                textColor: "#16a34a",
                iconColor: "#22c55e"
            },
            {
                title: "Pending Review",
                count: pending,
                icon: <Hourglass className="w-6 h-6 sm:w-7 sm:h-7" />,
                bgColor: "#fffbeb",
                textColor: "#ea580c",
                iconColor: "#f59e0b"
            },
            {
                title: "Rejected",
                count: rejected,
                icon: <XCircle className="w-6 h-6 sm:w-7 sm:h-7" />,
                bgColor: "#fef2f2",
                textColor: "#dc2626",
                iconColor: "#ef4444"
            }
        ];
    }, []);

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 w-full">
            {statsData.map((stat) => (
                <StatsCard 
                    key={stat.title}
                    title={stat.title}
                    count={stat.count}
                    icon={stat.icon}
                    bgColor={stat.bgColor}
                    textColor={stat.textColor}
                    iconColor={stat.iconColor}
                />
            ))}
        </div>
    );
};

export default StatsSection;
