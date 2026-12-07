import { memo } from "react";

const STATUS_THEMES = {
  active: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
  success: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
  verified: "bg-emerald-50 text-emerald-600 border-emerald-200/60",
  approved: "bg-emerald-50 text-emerald-600 border-emerald-200/60",

  disabled: "bg-amber-50 text-amber-600 border-amber-200/60",
  inactive: "bg-amber-50 text-amber-600 border-amber-200/60",
  expired: "bg-rose-50 text-rose-600 border-rose-200/60",
  pending: "bg-amber-50 text-amber-600 border-amber-200/60",
  warning: "bg-amber-50 text-amber-600 border-amber-200/60",

  rejected: "bg-rose-50 text-rose-600 border-rose-200/60",
  blocked: "bg-rose-50 text-rose-600 border-rose-200/60",
  failed: "bg-rose-50 text-rose-600 border-rose-200/60",

  info: "bg-blue-50 text-blue-600 border-blue-200/60",
  primary: "bg-blue-50 text-blue-600 border-blue-200/60",
};

function AdminStatusBadgeComponent({
  status,
  label,
  showDot = false,
  className = "",
}) {
  const normalizedKey = String(status || label || "")
    .toLowerCase()
    .trim()
    .replace(/[\s-_]+/g, "");

  const matchedTheme =
    STATUS_THEMES[normalizedKey] ||
    STATUS_THEMES[status?.toLowerCase()] ||
    "bg-slate-50 text-slate-600 border-slate-200/60";

  const displayLabel = label || status || "Unknown";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-normal border ${matchedTheme} ${className}`}
    >
      {showDot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      )}
      <span>{displayLabel}</span>
    </span>
  );
}

const AdminStatusBadge = memo(AdminStatusBadgeComponent);
export default AdminStatusBadge;
