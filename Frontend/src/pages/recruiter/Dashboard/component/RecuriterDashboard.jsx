import { useState, useEffect, useRef } from 'react';
import {
    ShieldCheck, User, Plus,
    ExternalLink, Calendar, CheckCircle2, Clock, XCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getRecruiterInterviews, updateInterview } from '../../../../services/internship/publicInternshipService';
import StatsSection from './StatsSection';
import ManagedHiringBanner from './ManagedHiringBanner';
import FilterSection from './FilterSection';
import { useNavigate } from "react-router-dom";

const RecuriterDashboard = () => {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [dateFilter, setDateFilter] = useState('');
    const [visibleCount, setVisibleCount] = useState(8);
    const [verificationProgress] = useState(70); // Set this dynamically as needed
    const [rescheduleData, setRescheduleData] = useState(null);
    const [cancelInterviewId, setCancelInterviewId] = useState(null);
    const dateInputRef = useRef(null);
    const navigate = useNavigate()

    useEffect(() => {
        const fetchInterviews = async () => {
            try {
                setLoading(true);

                const response = await getRecruiterInterviews({
                    page: 1,
                    limit: 100,
                });

                if (response.success) {
                    const mappedInterviews = (response.data?.data.interviews || []).map((item) => {
                        const scheduledDate = new Date(item.scheduledAt);
                        const candidate = item.applicationId?.candidateId;

                        const candidateName =
                            `${candidate?.firstName || ""} ${candidate?.lastName || ""}`.trim() ||
                            "Unknown Candidate";

                        const position =
                            item.jobId?.title ||
                            item.internshipId?.title ||
                            "N/A";

                        const date = scheduledDate.toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        });

                        const time = scheduledDate.toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                        });

                        const statusMap = {
                            UPCOMING: "Upcoming",
                            RESCHEDULED: "Upcoming",
                            COMPLETED: "Completed",
                            MISSED: "Missed",
                            CANCELLED: "Cancelled",
                        };

                        return {
                            id: item._id,
                            candidateName,
                            position,
                            date,
                            time,
                            status: statusMap[item.status] || item.status,
                            backendStatus: item.status,
                            scheduledAt: item.scheduledAt,
                        };
                    });

                    setInterviews(mappedInterviews);
                }
            } catch (error) {
                console.error("Failed to fetch interviews:", error);
                toast.error("Failed to load interviews");
            } finally {
                setLoading(false);
            }
        };

        fetchInterviews();
    }, []);

    const handleSetSearchQuery = (val) => {
        setSearchQuery(val);
        setVisibleCount(8);
    };

    const handleSetStatusFilter = (val) => {
        setStatusFilter(val);
        setVisibleCount(8);
    };

    const openCalendar = () => {
        if (dateInputRef.current && typeof dateInputRef.current.showPicker === 'function') {
            dateInputRef.current.showPicker();
        } else if (dateInputRef.current) {
            dateInputRef.current.focus();
        }
    };

    const handleReschedule = (id, newDateStr) => {
        if (!newDateStr) return;

        const candidate = interviews.find((item) => item.id === id);

        if (!candidate) return;

        if (candidate.status === "Missed") {
            const oldDateObj = new Date(candidate.scheduledAt);
            const [year, month, day] = newDateStr.split("-");

            const newDateLocal = new Date(
                Number(year),
                Number(month) - 1,
                Number(day)
            );

            oldDateObj.setHours(0, 0, 0, 0);
            newDateLocal.setHours(0, 0, 0, 0);

            if (newDateLocal < oldDateObj) {
                toast.error("Cannot reschedule a missed interview to a past date");
                return;
            }
        }

        setRescheduleData({
            id,
            newDateStr,
        });
    };
    const confirmReschedule = async () => {
        if (!rescheduleData) return;

        const { id, newDateStr } = rescheduleData;

        try {
            const [year, month, day] = newDateStr.split("-");

            const candidate = interviews.find((item) => item.id === id);

            if (!candidate) return;

            const oldDate = new Date(candidate.scheduledAt);

            const newDate = new Date(oldDate);
            newDate.setFullYear(
                Number(year),
                Number(month) - 1,
                Number(day)
            );

            const response = await updateInterview(id, {
                scheduledAt: newDate.toISOString(),
                status: "RESCHEDULED",
            });

            if (!response.success) {
                toast.error(response.message || "Failed to reschedule interview");
                return;
            }

            const updatedInterview = response.data?.data || response.data;

            const scheduledDate = new Date(
                updatedInterview?.scheduledAt || newDate
            );

            const formattedDate = scheduledDate.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            });

            const formattedTime = scheduledDate.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
            });

            setInterviews((prev) =>
                prev.map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            date: formattedDate,
                            time: formattedTime,
                            scheduledAt:
                                updatedInterview?.scheduledAt || newDate.toISOString(),
                            status: "Upcoming",
                            backendStatus: "RESCHEDULED",
                        }
                        : item
                )
            );

            setRescheduleData(null);

            toast.success("Interview rescheduled successfully");
        } catch (error) {
            console.error("Reschedule interview error:", error);
            toast.error("Something went wrong while rescheduling");
        }
    };

    const handleCancel = (id) => {
        setCancelInterviewId(id);
    };

   const filteredData = interviews.filter((item) => {
    const search = searchQuery.trim().toLowerCase();

    const matchesSearch =
        !search ||
        item.candidateName?.toLowerCase().includes(search) ||
        item.position?.toLowerCase().includes(search);

    const matchesStatus =
        statusFilter === "All" ||
        item.status === statusFilter;

    let matchesDate = true;

    if (dateFilter) {
        const itemDate = new Date(item.scheduledAt);

        if (!Number.isNaN(itemDate.getTime())) {
            const year = itemDate.getFullYear();
            const month = String(itemDate.getMonth() + 1).padStart(2, "0");
            const day = String(itemDate.getDate()).padStart(2, "0");

            const itemDateLocal = `${year}-${month}-${day}`;

            matchesDate = itemDateLocal === dateFilter;
        }
    }

    return matchesSearch && matchesStatus && matchesDate;
});

    const paginatedData = filteredData.slice(0, visibleCount);
    const remainingInterviews = Math.max(0, filteredData.length - visibleCount);

    const handlePostOpportunity = () => {
        navigate("/recruiter/post-job")
    }


    return (
        <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto pb-8">

            {/* Verification Banner */}
            <div className="bg-[#FFFFFF] rounded-2xl p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#FFEDD5] flex items-center justify-center shrink-0">
                        <ShieldCheck className="text-[#F59E0B]" size={24} />
                    </div>
                    <div className="w-full flex-1 min-w-0">
                        <h3 className="text-[#BD6A0D] font-bold text-[16px] xs:text-[17px] md:text-[20px] whitespace-nowrap">Verification Pending</h3>
                        <p className="text-[#BD6A0D] text-[11px] xs:text-[12px] sm:text-[13px] md:text-[15px] whitespace-nowrap tracking-tight">Your enterprise profile is being reviewed.</p>

                        {/* Mobile Progress Bar */}
                        <div className="flex md:hidden flex-col gap-1 w-full mt-3">
                            <div className="flex justify-between items-center">
                                <span className="text-[#BD6A0D] text-[10px] font-bold tracking-wider uppercase">Progress</span>
                                <span className="text-[#BD6A0D] text-[10px] font-bold">{verificationProgress}%</span>
                            </div>
                            <div className="w-full bg-[#FEE2B5] h-1.5 rounded-full overflow-hidden">
                                <div
                                    className="bg-[#F59E0B] h-full rounded-full transition-all duration-500 ease-in-out"
                                    style={{ width: `${verificationProgress}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-24 lg:gap-48 w-full md:w-auto mt-2 md:mt-0">
                    {/* Desktop Progress Bar */}
                    <div className="hidden md:flex flex-col gap-1 w-24 md:w-32">
                        <span className="text-[#BD6A0D] text-[11px] font-bold tracking-wider uppercase">Progress</span>
                        <div className="w-full bg-[#FEE2B5] h-1.5 rounded-full overflow-hidden">
                            <div
                                className="bg-[#F59E0B] h-full rounded-full transition-all duration-500 ease-in-out"
                                style={{ width: `${verificationProgress}%` }}
                            ></div>
                        </div>
                    </div>
                    <button type='button' onClick={() => {
                        navigate("/recruiter/profile")
                    }} className="bg-[#F48C17] hover:bg-[#D97706] cursor-pointer text-white px-5 py-2.5 rounded-lg font-medium text-[14px] transition-colors whitespace-nowrap w-full md:w-auto mt-2 md:mt-0">
                        View Details
                    </button>
                </div>
            </div>

            {/* Welcome Banner */}
            <div className="bg-white border border-[#CCCCCC] rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4 w-full md:w-auto min-w-0">
                    <div className="w-12 h-12 rounded-full border border-blue-200 flex items-center justify-center shrink-0">
                        <User className="text-[#012C95]" size={24} />
                    </div>
                    <div className="flex-1 min-w-0 w-full">
                        <h2 className="text-[#111827] font-bold text-[16px] xs:text-[18px] md:text-[24px] whitespace-nowrap">Welcome back, Recruiter</h2>
                        <p className="text-[#6B7280] text-[11px] xs:text-[12px] sm:text-[13px] md:text-[15px] whitespace-nowrap tracking-tight">Here's what's happening in your portal today.</p>
                    </div>
                </div>
                <button
                    type='button'
                    onClick={handlePostOpportunity}
                    className="text-white px-5 py-2.5 rounded-lg font-medium text-[14px] flex items-center justify-center gap-2 transition-opacity hover:opacity-90 w-full md:w-auto"
                    style={{ background: 'linear-gradient(180deg, #003996 0%, #005DF6 100%)' }}
                >
                    <Plus size={18} />
                    Post New Opportunity
                </button>
            </div>

            {/* Managed Hiring Banner */}
            <ManagedHiringBanner />

            {/* Stats Cards */}
            <StatsSection />

            {/* Filters */}
            <FilterSection
                searchQuery={searchQuery}
                setSearchQuery={handleSetSearchQuery}
                statusFilter={statusFilter}
                setStatusFilter={handleSetStatusFilter}
                dateFilter={dateFilter}
                setDateFilter={setDateFilter}
            />

            {/* Interview Schedule Table Container */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col">
                <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 border-b border-gray-100">
                    <div>
                        <h3 className="text-[#111827] font-bold text-[18px]">Interview Schedule</h3>
                        <p className="text-[#6B7280] text-[13px] mt-0.5">Manage your interview schedule.</p>
                    </div>
                    <div className="relative">
                        <button
                            type='button'
                            onClick={openCalendar} className="flex items-center gap-2 text-[#0165FF] hover:text-[#0052CC] text-[14px] font-medium transition-colors">
                            View Calendar
                            <ExternalLink size={16} />
                        </button>
                        <input
                            type="date"
                            ref={dateInputRef}
                            aria-label="Filter interview schedule by date"
                            value={dateFilter || ''}
                            onChange={(e) => setDateFilter(e.target.value)}
                            style={{ right: '120px' }}
                            className="absolute top-1/2 -translate-y-1/2 opacity-0 w-0 h-0 pointer-events-none"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="bg-[#F9FAFB] border-b border-gray-200">
                                <th scope="col" className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider w-20">S.No.</th>
                                <th scope="col" className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Candidate & Position</th>
                                <th scope="col" className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider">Scheduled Time</th>
                                <th scope="col" className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-center">Status</th>
                                <th scope="col" className="px-6 py-4 text-[11px] font-bold text-gray-500 uppercase tracking-wider text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {paginatedData.length > 0 ? (
                                paginatedData.map((item, index) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4 text-[14px] font-medium text-gray-900">{index + 1}</td>
                                        <td className="px-6 py-4">
                                            <div className="text-[14px] font-medium text-gray-900">{item.candidateName}</div>
                                            <div className="text-[13px] text-gray-500 mt-0.5">{item.position}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-[14px] font-medium text-gray-900">{item.time}</div>
                                            <div className="text-[12px] text-gray-500 mt-0.5">{item.date}</div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {item.status === 'Completed' && (
                                                <span className="inline-flex items-center gap-1.5 text-[#10B981] text-[13px] font-medium">
                                                    <CheckCircle2 size={16} />
                                                    Completed
                                                </span>
                                            )}
                                            {item.status === 'Upcoming' && (
                                                <span className="inline-flex items-center gap-1.5 text-[#3B82F6] text-[13px] font-medium">
                                                    <Clock size={16} />
                                                    Upcoming
                                                </span>
                                            )}
                                            {item.status === 'Missed' && (
                                                <span className="inline-flex items-center gap-1.5 text-[#EF4444] text-[13px] font-medium">
                                                    Missed
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                {item.status === 'Completed' ? (
                                                    <button type="button" disabled className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gray-100 text-gray-400 text-[13px] font-medium cursor-not-allowed">
                                                        <CheckCircle2 size={14} />
                                                        Completed
                                                    </button>
                                                ) : (
                                                    <>
                                                        <div className="relative inline-flex flex-col items-center">
                                                            <button
                                                                type="button"
                                                                onClick={(e) => {
                                                                    const input = e.currentTarget.nextElementSibling;

                                                                    if (input && typeof input.showPicker === 'function') {
                                                                        input.showPicker();
                                                                    } else if (input) {
                                                                        input.focus();
                                                                    }
                                                                }}
                                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-blue-200 text-[#0165FF] hover:bg-blue-50 text-[13px] font-medium transition-colors"
                                                            >
                                                                <Calendar size={14} />
                                                                Reschedule
                                                            </button>

                                                            <input
                                                                type="date"
                                                                aria-label="Reschedule interview date"
                                                                onChange={(e) => handleReschedule(item.id, e.target.value)}
                                                                className="absolute opacity-0 w-0 h-0 pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                                            />

                                                            {rescheduleData?.id === item.id && (
                                                                <div className="absolute top-full mt-2 z-40 w-64 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
                                                                    <p className="text-xs text-gray-600 mb-3">
                                                                        Are you sure you want to reschedule your interview?
                                                                    </p>

                                                                    <div className="flex items-center justify-end gap-2">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => setRescheduleData(null)}
                                                                            className="px-3 py-1.5 rounded-md border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50"
                                                                        >
                                                                            No
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            onClick={confirmReschedule}
                                                                            className="px-3 py-1.5 rounded-md bg-[#0165FF] text-white text-xs font-medium hover:bg-[#0052CC]"
                                                                        >
                                                                            Yes, Reschedule
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                        <div className="relative inline-flex flex-col items-center">
                                                            <button
                                                                type="button"
                                                                onClick={() => handleCancel(item.id)}
                                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-red-200 text-[#EF4444] hover:bg-red-50 text-[13px] font-medium transition-colors"
                                                            >
                                                                <XCircle size={14} />
                                                                Cancel
                                                            </button>

                                                            {cancelInterviewId === item.id && (
                                                                <div className="absolute top-full mt-2 right-0 z-40 w-56 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
                                                                    <p className="text-xs text-gray-600 mb-3">
                                                                        Are you sure you want to cancel this interview?
                                                                    </p>

                                                                    <div className="flex items-center justify-end gap-2">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => setCancelInterviewId(null)}
                                                                            className="px-3 py-1.5 rounded-md border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50"
                                                                        >
                                                                            No
                                                                        </button>

                                                                        <button
                                                                            type="button"
                                                                            onClick={async () => {
                                                                                try {
                                                                                    const response = await updateInterview(cancelInterviewId, {
                                                                                        status: "CANCELLED",
                                                                                    });

                                                                                    if (!response.success) {
                                                                                        toast.error(response.message || "Failed to cancel interview");
                                                                                        return;
                                                                                    }

                                                                                    setInterviews((prev) =>
                                                                                        prev.map((interview) =>
                                                                                            interview.id === cancelInterviewId
                                                                                                ? {
                                                                                                    ...interview,
                                                                                                    status: "Cancelled",
                                                                                                    backendStatus: "CANCELLED",
                                                                                                }
                                                                                                : interview
                                                                                        )
                                                                                    );

                                                                                    setCancelInterviewId(null);

                                                                                    toast.success("Interview cancelled successfully");
                                                                                } catch (error) {
                                                                                    console.error("Cancel interview error:", error);
                                                                                    toast.error("Something went wrong while cancelling");
                                                                                }
                                                                            }}
                                                                            className="px-3 py-1.5 rounded-md bg-[#EF4444] text-white text-xs font-medium hover:bg-[#DC2626]"
                                                                        >
                                                                            Yes, Cancel
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>

                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                        No interviews found matching your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {remainingInterviews > 0 && (
                    <button
                        type="button"
                        onClick={() => setVisibleCount(prev => prev + 8)}
                        className="w-full bg-[#E5E7EB]/50 py-3 text-center border-t border-gray-200 cursor-pointer hover:bg-[#E5E7EB] transition-colors"
                    >
                        <span className="text-[#0165FF] text-[13px] font-medium">See remaining {remainingInterviews} interviews for today</span>
                    </button>
                )}

                {visibleCount > 8 && remainingInterviews === 0 && (
                    <button
                        type="button"
                        onClick={() => setVisibleCount(8)}
                        className="w-full bg-[#E5E7EB]/50 py-3 text-center border-t border-gray-200 cursor-pointer hover:bg-[#E5E7EB] transition-colors"
                    >
                        <span className="text-[#0165FF] text-[13px] font-medium">Show Less</span>
                    </button>
                )}
            </div>

        </div>
    );
};

export default RecuriterDashboard;
