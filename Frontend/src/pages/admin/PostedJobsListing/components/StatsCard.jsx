import React from 'react';

const StatsCard = ({ title, count, icon, bgColor, textColor, iconColor }) => {
    return (
        <div className="bg-white rounded-xl p-3 sm:p-5 flex flex-row items-center gap-3 sm:gap-4 shadow-sm border border-slate-100 transition-all duration-200 hover:border-blue-500 hover:shadow-md cursor-pointer">
            <div 
                className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0" 
                style={{ backgroundColor: bgColor, color: iconColor }}
            >
                {icon}
            </div>
            <div className="flex flex-col">
                <span className="text-[10px] sm:text-xs text-slate-500 mb-0.5 font-medium leading-tight">{title}</span>
                <span className="font-bold text-xl sm:text-[30px] sm:leading-[36px] tracking-normal align-middle" style={{ color: textColor, fontFamily: 'Inter, sans-serif' }}>{count}</span>
            </div>
        </div>
    );
};

export default StatsCard;
