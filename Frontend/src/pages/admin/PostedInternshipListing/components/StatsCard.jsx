import React from 'react';

const StatsCard = ({ title, count, icon, bgColor, textColor, iconColor }) => {
    return (
        <div className="bg-white rounded-2xl p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3.5 shadow-xs border border-slate-100 min-w-0 w-full transition-all duration-200 hover:border-blue-500 hover:shadow-md cursor-pointer">
            <div 
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0" 
                style={{ backgroundColor: bgColor, color: iconColor }}
            >
                {icon}
            </div>
            <div className="flex flex-col min-w-0">
                <span className="text-[11px] sm:text-xs text-slate-500 font-medium leading-tight mb-0.5">{title}</span>
                <span className="font-bold text-2xl sm:text-[28px] leading-tight" style={{ color: textColor, fontFamily: 'Inter, sans-serif' }}>{count}</span>
            </div>
        </div>
    );
};

export default StatsCard;
