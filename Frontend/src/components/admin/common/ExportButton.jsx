import { memo } from "react";
import { Download } from "lucide-react";
import { canCurrentUserExportCsv } from "../../../utils/helper/roleUtils";

/**
 * Universal ExportButton component for Admin Portal tables & listings.
 * Provides unified styling, download icon, and accessibility.
 * Supports both outline (white background + dark slate text) and primary (blue background + white text).
 */
const ExportButton = memo(function ExportButton({
  onClick,
  label = "Export",
  className = "",
  disabled = false,
  size = 14,
  variant,
}) {
  const isPrimary =
    variant === "primary" ||
    className.includes("bg-[#") ||
    className.includes("bg-blue");

  const baseStyle = isPrimary
    ? "bg-[#005DF6] hover:bg-[#0048C0] text-white border border-transparent shadow-xs"
    : "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 hover:border-slate-300 shadow-2xs";

  const iconClass = isPrimary ? "text-white" : "text-slate-600";
  const textClass = isPrimary ? "text-white" : "text-slate-700";

  const exportAllowed = canCurrentUserExportCsv();
  const isDisabled = disabled || !exportAllowed;

  return (
    <button
      type="button"
      onClick={exportAllowed ? onClick : undefined}
      disabled={isDisabled}
      title={!exportAllowed ? "Export CSV is not permitted for your account" : undefined}
      className={`h-9 px-3.5 text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 transition-all cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed ${baseStyle} ${className}`}
    >
      <Download size={size} className={`${iconClass} shrink-0`} />
      <span className={`${textClass} font-semibold select-none whitespace-nowrap`}>{label}</span>
    </button>
  );
});

export default ExportButton;

