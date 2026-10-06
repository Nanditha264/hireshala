import { FileText, Bell, Megaphone, Wallet } from "lucide-react";
import AdminStatCard from "../../../../components/admin/common/AdminStatCard";

const STATS_DATA = [
    {
        id: 1,
        title: "Homepage Banners",
        value: 12,
        icon: FileText,
        bgColor: "bg-[#E8EFFE]",
        textColor: "text-[#0052D4]",
        valueColor: "#0052D4",
    },
    {
        id: 2,
        title: "Notification",
        value: 6,
        icon: Bell,
        bgColor: "bg-[#E8EEFF]",
        textColor: "text-[#2563EB]",
        valueColor: "#2563EB",
    },
    {
        id: 3,
        title: "Announcements",
        value: 3,
        icon: Megaphone,
        bgColor: "bg-[#EDFAF1]",
        textColor: "text-[#10B981]",
        valueColor: "#10B981",
    },
    {
        id: 4,
        title: "Pricing Model",
        value: 4,
        icon: Wallet,
        bgColor: "bg-[#EDFAF1]",
        textColor: "text-[#0042B4]",
        valueColor: "#0042B4",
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
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
                {STATS_DATA.map((stat) => (
                    <AdminStatCard
                        key={stat.id}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        iconBg={stat.bgColor}
                        iconColor={stat.textColor}
                        valueColor={stat.valueColor}
                    />
                ))}
            </div>
        </div>
    );
};

export default ContentStatsCards;
