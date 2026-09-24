import React, { useState } from "react";
import { Plus, Globe, GraduationCap, Briefcase, Layers, Sliders, Clock, ArrowRight, Check } from "lucide-react";
import AddBannerModal from "./AddBannerModal";
import ManageBannersModal from "./ManageBannersModal";

const PORTALS_DATA = [
    {
        id: 1,
        title: "Public Website",
        icon: Globe,
        rightIcon: Globe,
        description: (
            <>
                Landing pages, promotional<br />
                hero banners, and visitor<br />
                marketing carousels.
            </>
        ),
        placements: 3,
        carousels: 1,
        lastUpdated: "Jul 26, 2026",
    },
    {
        id: 2,
        title: "Student Portal",
        icon: GraduationCap,
        rightIcon: Check,
        description: (
            <>
                Student dashboard top<br />
                banners,career guidance,<br />
                internships, and cohort carousels.
            </>
        ),
        placements: 6,
        carousels: 1,
        lastUpdated: "Jul 26, 2026",
    },
    {
        id: 3,
        title: "Recruiter Portal",
        icon: Briefcase,
        rightIcon: Briefcase,
        description: (
            <>
                Employer onboarding, campus<br />
                hiring drive banners, and recruiter<br />
                talent digests.
            </>
        ),
        placements: 6,
        carousels: 1,
        lastUpdated: "Jul 26, 2026",
    },
];

const BannerManagement = () => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [selectedManagePortal, setSelectedManagePortal] = useState(null);

    return (
        <div className="bg-white rounded-2xl p-6 sm:px-9 sm:pt-9 sm:pb-14 border border-slate-100 shadow-sm">
            {/* Header */}
            <div>
                {/* Top Header Row - Single Line */}
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 sm:gap-3">
                        <h2
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontWeight: 700,
                                color: "#00327D",
                            }}
                            className="text-[17px] xs:text-[19px] sm:text-[24px] whitespace-nowrap leading-tight"
                        >
                            Banner Management
                        </h2>
                        <span
                            className="hidden sm:inline-block bg-blue-100/70 text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0"
                            style={{ color: "#00327D" }}
                        >
                            3 Portals Active
                        </span>
                    </div>

                    <span
                        className="sm:hidden bg-[#E6F0FF] text-[#00327D] text-[11px] font-semibold px-2.5 py-0.5 rounded-full shrink-0 whitespace-nowrap"
                    >
                        3 Portals Active
                    </span>

                    <button
                        type="button"
                        onClick={() => setIsAddModalOpen(true)}
                        className="hidden sm:flex bg-gradient-to-b from-[#003996] to-[#005DF6] text-white font-medium text-sm items-center justify-center rounded-lg px-6 h-9 gap-2 transition-opacity hover:opacity-95 cursor-pointer shadow-xs"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add</span>
                    </button>
                </div>

                {/* Subtitle & Mobile Add Button Row */}
                <div className="flex items-end justify-between mt-1 sm:mt-1 gap-2">
                    <p
                        className="text-[11.5px] xs:text-xs sm:text-base leading-snug sm:leading-relaxed text-[#434653]"
                        style={{
                            fontFamily: "'Hanken Grotesk', Inter, sans-serif",
                            fontWeight: 400,
                        }}
                    >
                        Organize website and portal banner<br className="block sm:hidden" />
                        placements by platform portal.
                    </p>

                    <button
                        type="button"
                        onClick={() => setIsAddModalOpen(true)}
                        className="sm:hidden bg-[#0052D4] hover:bg-[#0042B4] text-white font-medium text-xs flex items-center justify-center rounded-md px-3 py-1.5 gap-1 shrink-0 cursor-pointer shadow-xs"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                    </button>
                </div>
            </div>

            {/* Cards Grid / Mobile Horizontal Scroll (1 Card Full + 1 Card Partial) */}
            <div className="flex md:grid md:grid-cols-3 overflow-x-auto md:overflow-visible gap-3.5 md:gap-8 mt-4 sm:mt-12 pb-2 md:pb-0 snap-x snap-mandatory scrollbar-none -mx-2 px-2 sm:mx-0 sm:px-0">
                {PORTALS_DATA.map((portal) => {
                    const PortalIcon = portal.icon;
                    const RightIcon = portal.rightIcon;
                    return (
                        <div
                            key={portal.id}
                            className="bg-gradient-to-b from-[#BFDBFEB2] to-[#FFFFFF] border border-[#D2E4FC] rounded-[16px] p-4 sm:p-5.5 w-[76%] min-w-[76%] max-w-[265px] sm:min-w-[280px] md:min-w-0 md:max-w-[299px] md:w-full shrink-0 snap-start flex flex-col justify-between hover:border-[#BCE0FF] transition-all"
                        >
                            <div>
                                {/* Title & Icon Header */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-10 h-10 rounded-full bg-[#D0E2FF] flex items-center justify-center text-[#003996] shrink-0">
                                            <PortalIcon className="w-5.5 h-5.5" />
                                        </div>
                                        <h3 className="font-bold text-slate-900 text-[15.5px] tracking-tight">{portal.title}</h3>
                                    </div>
                                    <RightIcon className="w-5 h-5 text-slate-400 opacity-60 shrink-0" />
                                </div>

                                {/* Description */}
                                <p className="text-[13.5px] text-[#434653] mt-3.5 leading-[21px] font-normal min-h-[42px]">
                                    {portal.description}
                                </p>

                                {/* Metrics */}
                                <div className="mt-6 space-y-3 text-[13.5px] text-slate-600">
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-slate-600 font-normal">
                                            <Layers className="w-3.5 h-3.5 text-slate-500 shrink-0" /> Total Banner Placements
                                        </span>
                                        <span className="font-medium text-slate-900 text-[14px]">{portal.placements}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-slate-600 font-normal">
                                            <Sliders className="w-3.5 h-3.5 text-slate-500 shrink-0" /> Number of Carousels
                                        </span>
                                        <span className="font-medium text-slate-900 text-[14px]">{portal.carousels}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-slate-600 font-normal">
                                            <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" /> Last Updated
                                        </span>
                                        <span className="font-normal text-slate-700">{portal.lastUpdated}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Link */}
                            <div className="pt-3.5 border-t-2 border-[#D0E2FF] mt-7">
                                <button
                                    type="button"
                                    onClick={() => setSelectedManagePortal(portal)}
                                    className="text-[#00327D] hover:text-[#002256] font-bold text-[14.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer w-full"
                                >
                                    <span>Manage Banners</span>
                                    <ArrowRight className="w-4 h-4 text-[#00327D]" />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Add Banner Modal */}
            <AddBannerModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />

            {/* Manage Banners Modal */}
            <ManageBannersModal
                isOpen={!!selectedManagePortal}
                portal={selectedManagePortal}
                onClose={() => setSelectedManagePortal(null)}
            />
        </div>
    );
};

export default BannerManagement;
