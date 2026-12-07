import  { useState, useMemo, useEffect } from 'react';
import toast from 'react-hot-toast';
import { getTickets ,getTicketStats } from '../../../services/candidate/recruiter-support-tickets';
import CommunicationHeader from './components/CommunicationHeader';
import CommunicationStats from './components/CommunicationStats';
import CommunicationTable from './components/CommunicationTable';
import TicketDetailModal from './components/TicketDetailModal';

const CATEGORY_LABELS = {
    JOB_POSTING: "Job Posting Issue",
    CANDIDATE_SCREENING: "Candidate Screening Issue",
    PROFILE_VERIFICATION: "Profile Verification Issue",
    OTHER: "Other",
};

export default function CommunicationLogs() {
    const [filterStatus, setFilterStatus] = useState('All');
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [totalTickets, setTotalTickets] = useState(0);
const [totalPages, setTotalPages] = useState(1);
const [ticketStats, setTicketStats] = useState(null);

useEffect(() => {
    const fetchTicketStats = async () => {
        try {
            const response = await getTicketStats();

            if (!response.success) {
                throw new Error(
                    response.message || "Failed to fetch ticket stats"
                );
            }

            setTicketStats(response.data?.data);
        } catch (error) {
            console.error(
                "Failed to fetch ticket stats:",
                error
            );
            toast.error("Could not load ticket summary from the server.");
        }
    };

    void fetchTicketStats();
}, []);

   useEffect(() => {
    const fetchTickets = async () => {
        try {
            setLoading(true);

            const response = await getTickets(
                currentPage,
                itemsPerPage
            );

            if (!response.success) {
                throw new Error(
                    response.message || "Failed to fetch tickets"
                );
            }

            const backendData = response.data?.data;

            const backendTickets = backendData?.tickets || [];

            const pagination = backendData?.pagination;

setTotalTickets(pagination?.total || 0);
setTotalPages(pagination?.totalPages || 1);

            const formattedTickets = backendTickets.map((ticket) => {
                const createdAt = new Date(ticket.createdAt);

                return {
                    id: ticket.ticketNumber,
                    subject: ticket.subject,
                    desc: ticket.description,
                    category:
                        CATEGORY_LABELS[ticket.category] ||
                        ticket.category,
                    status:
                        ticket.status.charAt(0) +
                        ticket.status.slice(1).toLowerCase(),
                    date: createdAt.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                    }),
                    time: createdAt.toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                    }),
                    author: "You",
                };
            });

            setTickets(formattedTickets);

        } catch (error) {
            console.error(
                "Failed to fetch communication logs:",
                error
            );
            setTickets([]);
            setTotalTickets(0);
            setTotalPages(1);
            toast.error("Could not load communication logs from the server.");
        } finally {
            setLoading(false);
        }
    };

    void fetchTickets();
}, [currentPage, itemsPerPage]);
    // Reset pagination when filter, search or itemsPerPage changes
    useEffect(() => {
        setCurrentPage(1);
    }, [filterStatus, searchQuery, itemsPerPage]);

    // 1. FILTER LOGIC
    const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
        const matchesStatus =
            filterStatus === "All" ||
            ticket.status.toLowerCase() === filterStatus.toLowerCase();

        const matchesSearch =
            ticket.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ticket.category.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesStatus && matchesSearch;
    });
}, [tickets, filterStatus, searchQuery]);

    // 2. PAGINATION LOGIC
const startIndex =
    (currentPage - 1) * itemsPerPage;

const paginatedTickets = filteredTickets;
    // Helper functions for status colors
    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'open': return 'text-blue-600';
            case 'resolved': return 'text-green-600';
            case 'pending': return 'text-orange-500';
            default: return 'text-gray-600';
        }
    };

    const getStatusBg = (status) => {
        switch (status?.toLowerCase()) {
            case 'open': return 'bg-blue-100 text-blue-600';
            case 'resolved': return 'bg-green-100 text-green-600';
            case 'pending': return 'bg-orange-100 text-orange-500';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-6">

                {/* --- HEADER TITLE SECTION --- */}
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Communication Logs</h1>
                    <p className="text-gray-500 text-xs sm:text-sm mt-1">View and track all your support tickets and communications.</p>
                </div>

                {/* --- SUMMARY CARDS (4 CARDS) --- */}
               <CommunicationStats
    tickets={tickets}
    ticketStats={ticketStats}
    filterStatus={filterStatus}
    setFilterStatus={setFilterStatus}
/>

                {/* --- SEARCH BAR & STATUS FILTER (BELOW 4 CARDS) --- */}
                <CommunicationHeader
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    filterStatus={filterStatus}
                    setFilterStatus={setFilterStatus}
                    getStatusColor={getStatusColor}
                    showTitle={false}
                />

                {/* --- TICKETS TABLE & PAGINATION --- */}
                <CommunicationTable
                    paginatedTickets={paginatedTickets}
                    filteredTickets={filteredTickets}
                    setSelectedTicket={setSelectedTicket}
                    filterStatus={filterStatus}
                    totalTickets={totalTickets}
                    setFilterStatus={setFilterStatus}
                    setSearchQuery={setSearchQuery}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    itemsPerPage={itemsPerPage}
                    setItemsPerPage={setItemsPerPage}
                    totalPages={totalPages}
                    startIndex={startIndex}
                    getStatusColor={getStatusColor}
                    loading={loading}
                />
            </div>

            {/* --- MODAL --- */}
            <TicketDetailModal
                selectedTicket={selectedTicket}
                onClose={() => setSelectedTicket(null)}
                getStatusBg={getStatusBg}
                getStatusColor={getStatusColor}
            />
        </div>
    );
}