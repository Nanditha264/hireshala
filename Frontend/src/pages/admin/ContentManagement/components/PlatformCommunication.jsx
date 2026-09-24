import React, { useState } from "react";
import { Plus, GraduationCap, Award, Users, Briefcase } from "lucide-react";
import CreateMessageModal from "./CreateMessageModal";
import ViewCommunicationModal from "./ViewCommunicationModal";

const NOTIFICATIONS_DATA = [
    {
        id: 1,
        title: "Summer Placement Drive 2026 Registrations Open",
        subtitle: "Priority: High • System Alert",
        audience: "Students Only",
        audienceIcon: GraduationCap,
        date: "Oct 12, 2025",
    },
    {
        id: 2,
        title: "New Resume Builder Feature Launched",
        subtitle: "Product Update • In-app Banner",
        audience: "Premium Members",
        audienceIcon: Award,
        date: "Oct 10, 2025",
    },
    {
        id: 3,
        title: "Live Q&A Session with Founders & Recruiters",
        subtitle: "Event Notification • Global",
        audience: "All Users",
        audienceIcon: Users,
        date: "Oct 06, 2025",
    },
    {
        id: 4,
        title: "Recruiter Hiring Digest - Q3 Tech Talent Snapshot",
        subtitle: "Market Insights • Newsletter",
        audience: "Recruiters",
        audienceIcon: Briefcase,
        date: "Oct 05, 2025",
    },
];

const ANNOUNCEMENTS_DATA = [
    {
        id: 1,
        title: "Platform Maintenance Scheduled for Midnight",
        subtitle: "System Alert • Global Announcement",
        audience: "All Users",
        audienceIcon: Users,
        date: "Nov 01, 2025",
    },
    {
        id: 2,
        title: "New Recruiter Verification Workflow Live",
        subtitle: "Feature Release • Recruiter Portal",
        audience: "Recruiters",
        audienceIcon: Briefcase,
        date: "Oct 28, 2025",
    },
    {
        id: 3,
        title: "Exclusive Internship Stipends Updated for Q4",
        subtitle: "Policy Update • Student Portal",
        audience: "Students Only",
        audienceIcon: GraduationCap,
        date: "Oct 20, 2025",
    },
];

const PlatformCommunication = () => {
    const [activeTab, setActiveTab] = useState("notifications");
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [selectedDetailItem, setSelectedDetailItem] = useState(null);

    const currentData = activeTab === "notifications" ? NOTIFICATIONS_DATA : ANNOUNCEMENTS_DATA;

    return (
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-100 shadow-sm">
            {/* Header */}
            <div>
                {/* Top Header Row */}
                <div className="flex items-center justify-between gap-3">
                    <h2
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 700,
                            color: "#00327D",
                        }}
                        className="text-[16px] xs:text-[18px] sm:text-[24px] whitespace-nowrap leading-tight"
                    >
                        Platform Communication
                    </h2>

                    <button
                        type="button"
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-[linear-gradient(180deg,#003996_0%,#005DF6_100%)] hover:opacity-95 text-white font-medium text-xs sm:text-sm flex items-center justify-center rounded-full sm:rounded-lg px-4 sm:px-6 h-8 sm:h-9 gap-1.5 transition-all cursor-pointer shadow-xs shrink-0"
                    >
                        <Plus className="w-4 h-4 stroke-[2.2]" />
                        <span>Create New</span>
                    </button>
                </div>

                {/* Subtitle */}
                <p
                    className="mt-1 text-xs sm:text-base leading-tight sm:leading-relaxed text-[#434653]"
                    style={{
                        fontFamily: "'Hanken Grotesk', Inter, sans-serif",
                        fontWeight: 400,
                    }}
                >
                    Broadcast notifications and site-<br className="block sm:hidden" />
                    wide announcement banners to users.
                </p>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-6 sm:gap-8 border-b border-slate-200 mt-5 sm:mt-6">
                <button
                    type="button"
                    onClick={() => setActiveTab("notifications")}
                    className={`pb-2.5 sm:pb-3 text-xs sm:text-sm font-bold transition-all relative cursor-pointer ${activeTab === "notifications"
                        ? "text-[#00327D] border-b-2 border-[#00327D]"
                        : "text-slate-500 font-medium hover:text-slate-800"
                        }`}
                >
                    Notifications ({NOTIFICATIONS_DATA.length})
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("announcements")}
                    className={`pb-2.5 sm:pb-3 text-xs sm:text-sm font-bold transition-all relative cursor-pointer ${activeTab === "announcements"
                        ? "text-[#00327D] border-b-2 border-[#00327D]"
                        : "text-slate-500 font-medium hover:text-slate-800"
                        }`}
                >
                    Announcements ({ANNOUNCEMENTS_DATA.length})
                </button>
            </div>

            {/* Table with Horizontal Scroll for Mobile & Desktop */}
            <div className="overflow-x-auto mt-4 pb-2 scrollbar-none">
                <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                        <tr className="border-b border-[#737784]/30 text-[11px] font-bold uppercase tracking-wider text-[#737784]">
                            <th className="py-3 px-2 min-w-[240px]">Title</th>
                            <th className="py-3 px-2 min-w-[140px]">Audience</th>
                            <th className="py-3 px-2 min-w-[110px]">Date</th>
                            <th className="py-3 px-2 text-center min-w-[100px]">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#737784]/30">
                        {currentData.map((item) => {
                            const AudienceIcon = item.audienceIcon;
                            const audienceColor =
                                item.audience === "Students Only"
                                    ? "#495E8A"
                                    : item.audience === "Premium Members"
                                        ? "#00327D"
                                        : "#334155";
                            return (
                                <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                                    <td className="py-3.5 px-2">
                                        <p className="text-xs sm:text-sm font-bold text-slate-900">{item.title}</p>
                                        <p className="text-[11px] text-slate-400 mt-0.5">{item.subtitle}</p>
                                    </td>
                                    <td className="py-3.5 px-2">
                                        <span
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-100/70 px-2.5 py-1 rounded-md whitespace-nowrap"
                                            style={{ color: audienceColor }}
                                        >
                                            {AudienceIcon && <AudienceIcon className="w-3.5 h-3.5" style={{ color: audienceColor }} />}
                                            {item.audience}
                                        </span>
                                    </td>
                                    <td className="py-3.5 px-2 text-xs text-slate-500 font-medium whitespace-nowrap">
                                        {item.date}
                                    </td>
                                    <td className="py-3.5 px-2 text-center">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedDetailItem(item)}
                                            className="bg-gradient-to-r from-[#1A56DB] to-[#0E2E75] text-white text-xs font-semibold rounded-[8px] inline-flex items-center justify-center transition-opacity hover:opacity-95 cursor-pointer shadow-xs"
                                            style={{
                                                width: "111px",
                                                height: "25px",
                                                padding: "8px 16px",
                                            }}
                                        >
                                            <span>View</span>
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* Create New Message Modal */}
            <CreateMessageModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />

            {/* View Communication Details Modal */}
            <ViewCommunicationModal
                isOpen={!!selectedDetailItem}
                item={selectedDetailItem}
                onClose={() => setSelectedDetailItem(null)}
            />
        </div>
    );
};

export default PlatformCommunication;
