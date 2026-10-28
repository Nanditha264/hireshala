import React from "react";
import { STAT_CARDS_DATA } from "../data/studentMockData";

const StudentStatsCards = () => {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
            {STAT_CARDS_DATA.map((card) => {
                const valColor = card.iconColor || "text-blue-600";
                return (
                    <div
                        key={card.id}
                        className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
                    >
                        <span
                            className="text-xs font-medium text-slate-600  truncate"
                            title={card.title}
                        >
                            {card.title}
                        </span>
                        <span className={`text-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-1 ${valColor}`}>
                            {typeof card.value === "number" ? card.value.toLocaleString() : card.value}
                        </span>
                    </div>
                );
            })}
        </div>
    );
};

export default StudentStatsCards;
