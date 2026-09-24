import React from "react";

export default function ProfileFieldIcon({
  icon: Icon,
  mobileSize = 16,
  desktopSize = 18,
  className = "text-[#94A3B8]",
  marginTop = "mt-0.5",
}) {
  return (
    <div className={`w-7 sm:w-9 flex items-center justify-center shrink-0 ${marginTop}`}>
      <Icon size={mobileSize} className={`${className} sm:hidden`} />
      <Icon size={desktopSize} className={`${className} hidden sm:block`} />
    </div>
  );
}
