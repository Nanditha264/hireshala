import React from "react";
import { STAT_CARDS_DATA } from "../data/studentMockData";

const StudentStatsCards = () => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {STAT_CARDS_DATA.map((card) => {
                const IconComponent = card.icon;
                return (
                    <div
                        key={card.id}
                        className="bg-white rounded-2xl p-3 sm:p-5 border border-slate-200/80 shadow-2xs flex items-center gap-2.5 sm:gap-4 transition-all duration-200 hover:border-blue-500 hover:shadow-xs cursor-pointer"
                    >
                        <div
                            className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center shrink-0`}
                        >
                            <IconComponent className="w-4.5 h-4.5 sm:w-6 sm:h-6 stroke-[2]" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-[10px] sm:text-xs font-semibold text-slate-500 tracking-tight leading-tight truncate sm:whitespace-normal">
                                {card.title}
                            </p>
                            <h3 className="text-sm sm:text-lg font-semibold text-slate-900 mt-0.5 tracking-tight">
                                {card.value}
                            </h3>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default StudentStatsCards;
