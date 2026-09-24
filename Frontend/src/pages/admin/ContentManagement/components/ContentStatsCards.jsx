import React from "react";
import { FileText, Bell, Megaphone, Wallet } from "lucide-react";

const STATS_DATA = [
    {
        id: 1,
        title: "Homepage Banners",
        value: 12,
        icon: FileText,
        bgColor: "bg-[#E8EFFE]",
        textColor: "text-[#0052D4]",
        valueColor: "#002B70",
    },
    {
        id: 2,
        title: "Notification",
        value: 6,
        icon: Bell,
        bgColor: "bg-[#E8EEFF]",
        textColor: "text-[#2563EB]",
        valueColor: "#002B70",
    },
    {
        id: 3,
        title: "Announcements",
        value: 3,
        icon: Megaphone,
        bgColor: "bg-[#EDFAF1]",
        textColor: "text-[#10B981]",
        valueColor: "#15803D",
    },
    {
        id: 4,
        title: "Pricing Model",
        value: 4,
        icon: Wallet,
        bgColor: "bg-[#EDFAF1]",
        textColor: "text-[#0042B4]",
        valueColor: "#002B70",
    },
];

const ContentStatsCards = () => {
    return (
        <div className="space-y-4">
            {/* Page Title (Mobile Only) */}
            <h1 className="text-xl font-bold text-[#002266] tracking-tight sm:hidden">
                Content Management
            </h1>

            {/* 2x2 Grid on Mobile, 4 Cols on Desktop */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
                {STATS_DATA.map((stat) => {
                    const IconComponent = stat.icon;
                    return (
                        <div
                            key={stat.id}
                            className="bg-white rounded-2xl p-2.5 sm:p-5 border border-slate-300/90 shadow-2xs flex items-center gap-2 sm:gap-4 hover:border-blue-500 hover:shadow-xs transition-all duration-200 cursor-pointer"
                        >
                            <div
                                className={`w-8.5 h-8.5 sm:w-13 sm:h-13 rounded-xl sm:rounded-2xl ${stat.bgColor} ${stat.textColor} flex items-center justify-center shrink-0`}
                            >
                                <IconComponent className="w-4.5 h-4.5 sm:w-6.5 sm:h-6.5 stroke-[2.2]" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-[9.5px] xs:text-[10.5px] sm:text-sm font-medium text-slate-500 whitespace-nowrap leading-tight">
                                    {stat.title}
                                </p>
                                <h3
                                    className="text-base sm:text-3xl font-extrabold mt-0.5"
                                    style={{ color: stat.valueColor }}
                                >
                                    {stat.value}
                                </h3>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ContentStatsCards;
