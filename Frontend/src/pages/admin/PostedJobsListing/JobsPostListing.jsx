import React, { useState } from 'react';
import toast from 'react-hot-toast';
import StatsSection from './components/StatsSection';
import JobsTable from './components/JobsTable';
import { jobsData } from './components/mock';

const JobsPostListing = () => {
    const [jobs, setJobs] = useState(jobsData);
    const [isLoading, setIsLoading] = useState(false);

    const handleStatusChange = async (id, newStatus) => {
        // Optimistic UI state update (supports id, job_id, and MongoDB _id)
        setJobs(prev =>
            prev.map(item => ((item.id === id || item._id === id || item.job_id === id) ? { ...item, status: newStatus } : item))
        );
        toast.success(`Job status updated to "${newStatus}"`);
    };

    return (
        <div className="font-sans text-slate-700 w-full max-w-full min-w-0 pb-8">
            {/* Mobile Page Title */}
            <h1 className="md:hidden text-2xl sm:text-[28px] font-bold text-[#002068] mb-4 tracking-tight">
                Job Posted List
            </h1>

            <StatsSection jobs={jobs} />
            <JobsTable
                jobs={jobs}
                onStatusChange={handleStatusChange}
                isLoading={isLoading}
            />
        </div>
    );
};

export default JobsPostListing;
