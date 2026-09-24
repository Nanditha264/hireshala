import React from "react";

export default function Loader({
  fullscreen = false,
  size = "w-14 h-14",
  className = "",
}) {
  const spinner = (
    <div className={`relative ${size} ${className}`}>
      <div className="absolute inset-0 border-4 border-[#012C95]/10 rounded-full"></div>
      <div className="absolute inset-0 border-4 border-t-[#012C95] rounded-full animate-spin"></div>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] bg-[#F5F9FD]">
        {spinner}
      </div>
    );
  }

  return spinner;
}
