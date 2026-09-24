
import { useState, useEffect } from "react";
import StatsCard from './StatsCard';
import totalActiveIcon from '../../../../assets/icons/total_active.svg';
import activeInternshipIcon from '../../../../assets/icons/active_internship.svg';
import activeJobsIcon from '../../../../assets/icons/active_jobs.svg';
import { RecruiterDashboardStats } from '../../../../services/recuriter/recruiter-job';

const StatsSection = () => {
    const [stats, setStats] = useState({
        totalListings: "00",
        activeInternship: "00",
        activeJobs: "00",
    });

    useEffect(() => {
        const fetchStats = async () => {
            const res = await RecruiterDashboardStats();
            const d = res.data?.data || res.data || {};
            if (res.success && d) {
                setStats({
                    totalListings: String(d.totalListings ?? d.total ?? 0).padStart(2, "0"),
                    activeInternship: String(d.activeInternships ?? d.activeInternship ?? 0).padStart(2, "0"),
                    activeJobs: String(d.activeJobsOnly ?? d.activeJobs ?? 0).padStart(2, "0"),
                });
            }
        };
        fetchStats();
    }, []);

    const statsData = [
        { title: 'TOTAL LISTINGS', value: stats.totalListings, icon: totalActiveIcon },
        { title: 'ACTIVE INTERNSHIP', value: stats.activeInternship, icon: activeInternshipIcon },
        { title: 'ACTIVE JOBS', value: stats.activeJobs, icon: activeJobsIcon }
    ];

    return (
        <div className="grid grid-cols-3 gap-2 md:gap-6 w-full">
            {statsData.map((stat, idx) => (
                <StatsCard
                    key={idx + "card"}
                    title={stat.title}
                    value={stat.value}
                    icon={stat.icon}
                    color={stat.color}
                    bg={stat.bg}
                    borderColor={stat.borderColor}
                />
            ))}
        </div>
    );
};

export default StatsSection;
