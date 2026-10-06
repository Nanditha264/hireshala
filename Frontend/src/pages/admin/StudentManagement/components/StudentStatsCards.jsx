import { STAT_CARDS_DATA } from "../data/studentMockData";
import AdminStatCard from "../../../../components/admin/common/AdminStatCard";

const StudentStatsCards = () => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
            {STAT_CARDS_DATA.map((card) => (
                <AdminStatCard
                    key={card.id}
                    title={card.title}
                    value={card.value}
                    icon={card.icon}
                    iconBg={card.iconBg}
                    iconColor={card.iconColor}
                    valueColor={card.iconColor}
                />
            ))}
        </div>
    );
};

export default StudentStatsCards;
