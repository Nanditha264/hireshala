import React, { memo } from "react";

const BADGE_TONES = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200",
  blue: "bg-blue-50 text-[#005DF6] border-blue-200/80",
  amber: "bg-amber-50 text-amber-700 border-amber-200/80",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
};

function AdminPageHeaderComponent({
  icon: Icon,
  title,
  subtitle,
  badge,
  badgeTone = "emerald",
  actions,
  variant = "card",
  className = "",
}) {
  const containerStyles =
    variant === "plain"
      ? "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full"
      : "bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5";

  const badgeCls = BADGE_TONES[badgeTone] || BADGE_TONES.emerald;

  return (
    <div className={`${containerStyles} font-['Inter',sans-serif] ${className}`}>
      <div className="flex items-center gap-3 min-w-0">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100/60">
            {React.isValidElement(Icon) ? Icon : <Icon className="w-5 h-5" />}
          </div>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-lg sm:text-xl font-semibold text-slate-800 tracking-tight leading-tight">
              {title}
            </h1>
            {badge && (
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border shrink-0 ${badgeCls}`}
              >
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-slate-400 font-normal mt-0.5 leading-relaxed truncate sm:whitespace-normal">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-center">
          {actions}
        </div>
      )}
    </div>
  );
}

const AdminPageHeader = memo(AdminPageHeaderComponent);
export default AdminPageHeader;
