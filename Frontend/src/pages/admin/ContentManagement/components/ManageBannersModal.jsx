import React from "react";
import { X, Layers, Pencil, Trash2 } from "lucide-react";

const PORTAL_BANNERS_MAP = {
    "Public Website": {
        placementsCount: "3 Placements",
        items: [
            {
                id: 1,
                title: "Hero Main Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "Launch Your Career in Tech with Top Companies",
            },
            {
                id: 2,
                title: "Featured Companies Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "200+ Hiring Partners Hiring Active Talent",
            },
        ],
    },
    "Student Portal": {
        placementsCount: "6 Placements",
        items: [
            {
                id: 1,
                title: "Dashboard Top Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "Welcome Back! Complete Your Technical Skill Assessment",
            },
            {
                id: 2,
                title: "Internship Program Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "Guaranteed 8-Week Industry Internship Batch",
            },
            {
                id: 3,
                title: "Career Launchpad Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "16-Week Intensive Fullstack Engineering Bootcamp",
            },
            {
                id: 4,
                title: "Career Guidance Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "Book 1-on-1 Resume Teardown with Staff Engineers",
            },
        ],
    },
    "Recruiter Portal": {
        placementsCount: "3 Placements",
        items: [
            {
                id: 1,
                title: "Employer Welcome Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "Hire Pre-Vetted Fullstack & Data Engineers in 7 Days",
            },
            {
                id: 2,
                title: "Hiring Drive Banner",
                type: "TYPE: SINGLE BANNER",
                status: "STATUS: ACTIVE",
                description: "Schedule Exclusive Campus Placement Drives for Q3",
            },
        ],
    },
};

const ManageBannersModal = ({ isOpen, onClose, portal }) => {
    if (!isOpen || !portal) return null;

    const portalData = PORTAL_BANNERS_MAP[portal?.title] || PORTAL_BANNERS_MAP["Public Website"];

    return (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 pt-10 sm:pt-4 bg-slate-900/40 backdrop-blur-xs overflow-y-auto">
            {/* Modal Container */}
            <div className="bg-white w-full max-w-[840px] rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-auto sm:my-8 flex flex-col max-h-[88vh] sm:max-h-[90vh] animate-in fade-in zoom-in-95 duration-150">

                {/* Header */}
                <div className="p-4 sm:p-7 pb-3 sm:pb-5 relative border-b border-slate-100/80 shrink-0 bg-white">
                    {/* Close Button */}
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-4 sm:top-6 right-4 sm:right-6 text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                        <X className="w-5 h-5 sm:w-5.5 sm:h-5.5" />
                    </button>

                    <div className="flex items-start justify-between gap-4 pr-6 sm:pr-8">
                        <div>
                            <h3 className="font-extrabold text-[#002B70] text-xl sm:text-[26px] tracking-tight leading-snug">
                                {portal.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium leading-tight">
                                Manage banner placements and carousels for the<br className="block sm:hidden" /> {portal.title}.
                            </p>
                        </div>

                        {/* Placements Badge */}
                        <div className="hidden sm:block border border-slate-200 text-slate-800 font-extrabold text-xs px-3.5 py-1.5 rounded-lg bg-white shadow-2xs shrink-0 self-end">
                            {portalData.placementsCount}
                        </div>
                    </div>
                </div>

                {/* Modal Body / Banners List */}
                <div className="p-4 sm:p-7 space-y-3.5 sm:space-y-4 overflow-y-auto flex-1">
                    {portalData?.items?.map((banner) => (
                        <div
                            key={banner.id}
                            className="border border-slate-200 bg-white rounded-2xl p-3.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 shadow-2xs hover:shadow-xs transition-all"
                        >
                            {/* Left Icon & Information */}
                            <div className="flex items-start gap-3 sm:gap-4 flex-1">
                                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#F0F5FF] flex items-center justify-center text-slate-800 shrink-0 mt-0.5 sm:mt-0">
                                    <Layers className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-slate-800 stroke-[2.2]" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between sm:justify-start gap-2">
                                        <h4 className="font-extrabold text-slate-900 text-sm sm:text-[16px] tracking-tight leading-snug">
                                            {banner.title}
                                        </h4>

                                        {/* Badges - Desktop Inline */}
                                        <div className="hidden sm:flex items-center gap-2">
                                            <span className="bg-[#EEF2F6] text-[#475569] text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-0.5 rounded-md">
                                                {banner.type}
                                            </span>
                                            <span className="bg-[#E5F7ED] text-[#10B981] text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-0.5 rounded-md">
                                                {banner.status}
                                            </span>
                                        </div>
                                    </div>

                                    <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium leading-tight">
                                        {banner.description}
                                    </p>
                                </div>
                            </div>

                            {/* Right Action Stack on Mobile */}
                            <div className="flex flex-col items-end gap-1.5 sm:flex-row sm:items-center sm:gap-3 shrink-0">
                                {/* Badges - Mobile Stacked Right */}
                                <span className="sm:hidden bg-[#E5F7ED] text-[#10B981] text-[9.5px] font-extrabold tracking-wider uppercase px-2 py-0.5 rounded-md">
                                    {banner.status}
                                </span>
                                <span className="sm:hidden bg-[#EEF2F6] text-[#475569] text-[9.5px] font-extrabold tracking-wider uppercase px-2 py-0.5 rounded-md">
                                    {banner.type}
                                </span>

                                {/* Buttons */}
                                <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-0">
                                    <button
                                        type="button"
                                        className="bg-[linear-gradient(180deg,#003996_0%,#005DF6_100%)] hover:opacity-95 text-white font-extrabold text-xs sm:text-sm px-3.5 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl flex items-center gap-1 sm:gap-1.5 transition-all cursor-pointer shadow-xs"
                                    >
                                        <Pencil className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                                        <span>Edit</span>
                                    </button>
                                    <button
                                        type="button"
                                        className="border border-[#FFD0D0] bg-white text-[#FF4D4D] hover:bg-red-50 font-extrabold text-xs sm:text-sm px-3 sm:px-4.5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl flex items-center gap-1 sm:gap-1.5 transition-all cursor-pointer"
                                    >
                                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                                        <span>Delete</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManageBannersModal;
