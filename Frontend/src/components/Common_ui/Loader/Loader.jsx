import React from "react";
import { Loader2 } from "lucide-react";

export default function Loader({
  fullscreen = false,
  size = "w-12 h-12",
  className = "",
  text = "Loading...",
  showText = false,
  variant = "default", // 'default' | 'button' | 'card'
}) {
  if (variant === "button") {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <Loader2 className="h-4 w-4 animate-spin text-current" />
        {showText && <span>{text}</span>}
      </span>
    );
  }

  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3.5 p-4 text-center">
      <div className={`relative ${size} ${className}`}>
        {/* Outer subtle ring */}
        <div className="absolute inset-0 rounded-full border-[3px] border-[#003399]/15"></div>
        {/* Animated gradient spinning ring */}
        <div className="absolute inset-0 rounded-full border-[3px] border-t-[#003399] border-r-[#005FF9] border-b-transparent border-l-transparent animate-spin"></div>
        {/* Pulse inner core */}
        <div className="absolute inset-2.5 rounded-full bg-[#003399]/10 animate-pulse flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-[#003399]"></div>
        </div>
      </div>
      {showText && (
        <p className="text-xs font-semibold tracking-wider text-[#002068] uppercase animate-pulse font-inter">
          {text}
        </p>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F8FAFF]/90 backdrop-blur-sm transition-all duration-300">
        {spinner}
      </div>
    );
  }

  return spinner;
}
