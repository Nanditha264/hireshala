import React from "react";

/* One tile — 300x205, radius 16, 1.5px #EAB308 border */
export default function Tile({ icon: Icon, title, subtitle, className = "" }) {
  return (
    <div className={`w-[300px] h-[205px] rounded-[16px] border-[1.5px] border-[#EAB308] bg-white flex flex-col items-center justify-center text-center gap-3 px-5 ${className}`}>
      <span className="w-14 h-14 rounded-full bg-[#EBF3FE] flex items-center justify-center">
        <Icon size={24} className="text-[#334155]" />
      </span>
      <p className="font-semibold text-[17px] text-[#000B28] leading-tight">{title}</p>
      {subtitle && <p className="text-[13px] text-[#94A3B8]">{subtitle}</p>}
    </div>
  );
}