import React from 'react';
import StatsSection from './components/StatsSection';
import JobsTable from './components/JobsTable';

const JobsPostListing = () => {
    return (
        <div className="font-sans text-slate-700 w-full space-y-4 sm:space-y-6 pb-12">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#002068] mb-6 px-1 md:hidden">Job Posted List</h1>
            <StatsSection />
            <JobsTable />
        </div>
    );
};

export default JobsPostListing;
