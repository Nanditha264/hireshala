import React from 'react';
const StatsCard = ({ title, value, icon, color, bg, borderColor }) => {
    const isImage = typeof icon === 'string';

    return (
        <div className="bg-white border border-gray-200 rounded-xl md:rounded-2xl p-2 sm:p-3 md:p-5 flex flex-col-reverse md:flex-row items-center md:justify-between text-center md:text-left gap-2 md:gap-0 min-w-0">
            <div className="w-full flex flex-col items-center md:items-start min-w-0">
                <p className="text-black text-[9px] xs:text-[10px] sm:text-[11px] md:text-[12px] font-medium tracking-tighter md:tracking-wider mb-1 truncate w-full">{title}</p>
                <h3 className="text-[#111827] text-[16px] xs:text-[18px] sm:text-[20px] md:text-[28px] font-bold leading-none">{value}</h3>
            </div>
            {isImage ? (
                <img src={icon} alt={title} className="w-10 h-10 xs:w-12 xs:h-12 md:w-[57px] md:h-[56px] shrink-0" />
            ) : (
                <div className={`w-10 h-10 xs:w-12 xs:h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl ${bg} ${color} flex items-center justify-center border ${borderColor} shrink-0`}>
                    {React.createElement(icon, { className: 'w-5 h-5 md:w-6 md:h-6' })}
                </div>
            )}
        </div>
    );
};

export default StatsCard;
