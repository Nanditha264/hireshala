import React from "react";

/**
 * Small colored label shown above a listing title, e.g. "MANAGED" or "DIRECT".
 */
export default function BadgeLabel({ badge }) {
  const color = badge === "MANAGED" ? "#d97706" : "#db2777";
  return (
    <span className="text-[11px] font-bold tracking-wide" style={{ color }}>
      {badge}
    </span>
  );
}