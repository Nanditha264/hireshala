import React from "react";
import { Check } from "lucide-react";

export default function FeatureColumn({ items, textColor = "text-[#001A3D]", fontClass = "font-medium" }) {
  return (
    <div className="flex flex-col gap-2.5 sm:gap-3.5 shrink-0 min-w-0">
      {items.map((item) => (
        <div key={item} className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          <div className="w-5 h-5 rounded-full bg-[#E8B10E] flex items-center justify-center shrink-0">
            <Check size={13} className="text-white stroke-[3]" />
          </div>
          <span className={`text-[13px] sm:text-[13.5px] xl:text-[14px] leading-[19px] sm:leading-[21px] ${fontClass} ${textColor} whitespace-normal sm:whitespace-nowrap`}>
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}
