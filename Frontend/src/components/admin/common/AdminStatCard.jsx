import { isValidElement } from "react";

/**
 * Standard reusable Admin Stat Card matching Corporate Launchpad design specifications.
 * Centralized to ensure UI consistency and eliminate code duplication.
 */
export default function AdminStatCard({
  title,
  label,
  value,
  count,
  icon,
  iconBg,
  bgColor,
  bg,
  iconColor,
  iconClass,
  fg,
  textColor,
  valueColor,
  valColor,
  subtitle,
  sub,
  className = "",
  onClick,
}) {
  const displayTitle = title ?? label ?? "";
  const displayValue = value ?? count ?? 0;
  const displaySubtitle = subtitle ?? sub;

  // Resolve background style/class
  const rawBg = iconBg || bgColor || bg || "";
  const isBgClass = typeof rawBg === "string" && rawBg.startsWith("bg-");
  const bgClass = isBgClass ? rawBg : "";

  // Resolve value color style/class
  const rawValColor = valueColor || valColor || textColor || fg || "";
  const isValColorClass = typeof rawValColor === "string" && rawValColor.startsWith("text-");
  const valClass = isValColorClass ? rawValColor : "";

  // Resolve icon color style/class
  const rawIconColor = iconColor || fg || iconClass || "";
  const isIconColorClass = typeof rawIconColor === "string" && rawIconColor.startsWith("text-");
  const iconCssClass = isIconColorClass ? rawIconColor : (iconClass || "");

  // Build safe badge inline style without spreading undefined
  const badgeStyle = {};
  if (!isBgClass && rawBg) {
    badgeStyle.backgroundColor = rawBg;
  }
  if (!isIconColorClass && rawIconColor) {
    badgeStyle.color = rawIconColor;
  }
  const hasBadgeStyle = Object.keys(badgeStyle).length > 0;

  // Build safe value inline style
  const valStyle = !isValColorClass && rawValColor ? { color: rawValColor } : undefined;

  const renderIcon = () => {
    if (!icon) return null;
    if (isValidElement(icon)) {
      return icon;
    }
    if (typeof icon === "function" || typeof icon === "object") {
      const IconComp = icon;
      return <IconComp className={`w-5 h-5 ${iconCssClass}`} strokeWidth={2.2} />;
    }
    return null;
  };

  const handleKeyDown = (e) => {
    if (onClick && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <div
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`bg-white h-[92px] sm:h-[114px] rounded-[8px] sm:rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-row items-center gap-3 sm:gap-4 transition-all duration-300 sm:hover:border-[#2166E8] sm:hover:shadow-[0_8px_24px_rgba(33,102,232,0.15)] sm:hover:-translate-y-1 cursor-pointer ${className}`}
    >
      {/* Icon Badge */}
      <div
        className={`w-[48px] h-[48px] sm:w-12 sm:h-12 rounded-[8px] sm:rounded-xl flex items-center justify-center shrink-0 p-3 ${bgClass}`}
        style={hasBadgeStyle ? badgeStyle : undefined}
      >
        {renderIcon()}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1 flex flex-col justify-center">
        <p className="font-['Inter'] font-bold sm:font-semibold text-[10px] sm:text-[12px] leading-[15px] sm:leading-[16px] tracking-[0.5px] sm:tracking-[1.1px] align-middle uppercase text-[#94A3B8] sm:text-[#585F6C] mb-0.5 whitespace-pre-line truncate">
          {displayTitle}
        </p>

        <h3
          className={`font-['Hanken_Grotesk'] font-bold text-[24px] sm:text-[28px] leading-[32px] sm:leading-[38px] tracking-[-0.6px] align-middle ${valClass}`}
          style={valStyle}
        >
          {displayValue}
        </h3>

        {displaySubtitle && (
          <p className="text-[10px] text-[#8ba0b9] truncate">
            {displaySubtitle}
          </p>
        )}
      </div>
    </div>
  );
}
