/**
 * =========================================================================
 * Changes added by Masood:
 * - Admin Internship Posted Listing feature
 * - Metric stats cards, responsive table with horizontal touch/mouse drag,
 *   search & filter controls, and Internship Details popup modal
 * =========================================================================
 */
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import StatsSection from './components/StatsSection';
import InternshipTable from './components/InternshipTable';
import { internshipsData } from './components/mock';

const InternshipPostListing = () => {
    const [internships, setInternships] = useState(internshipsData);
    const [isLoading, setIsLoading] = useState(false);

    /* 
     * Ready for API Integration:
     * When your backend endpoint is ready, simply uncomment the useEffect hook below:
     * 
     * useEffect(() => {
     *     const fetchInternships = async () => {
     *         try {
     *             setIsLoading(true);
     *             const response = await axios.get('/api/admin/internships');
     *             if (response.data && response.data.data) {
     *                 setInternships(response.data.data);
     *             }
     *         } catch (error) {
     *             console.error('Error fetching internships:', error);
     *             toast.error('Failed to load internships');
     *         } finally {
     *             setIsLoading(false);
     *         }
     *     };
     *     fetchInternships();
     * }, []);
     */

    const handleStatusChange = async (id, newStatus) => {
        // Optimistic UI state update (supports both id and MongoDB _id)
        setInternships(prev =>
            prev.map(item => ((item.id === id || item._id === id) ? { ...item, status: newStatus } : item))
        );
        toast.success(`Internship status updated to "${newStatus}"`);

        /* 
         * API Status Update:
         * try {
         *     await axios.patch(`/api/admin/internships/${id}/status`, { status: newStatus });
         * } catch (error) {
         *     console.error('Error updating status:', error);
         *     toast.error('Failed to update status on server');
         * }
         */
    };

    return (
        <div className="font-sans text-slate-700 w-full max-w-full min-w-0 pb-8">
            {/* Mobile Page Title */}
            <h1 className="md:hidden text-2xl sm:text-[28px] font-bold text-[#002068] mb-4 tracking-tight">
                Internship Posted List
            </h1>

            <StatsSection internships={internships} />
            <InternshipTable
                internships={internships}
                onStatusChange={handleStatusChange}
                isLoading={isLoading}
            />
        </div>
    );
};

export default InternshipPostListing;
