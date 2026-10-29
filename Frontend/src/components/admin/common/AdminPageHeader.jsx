import React, { memo } from "react";

function AdminPageHeaderComponent({
  icon: Icon,
  title,
  subtitle,
  badge,
  actions,
  className = "",
}) {
  return (
    <div
      className={`bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 ${className}`}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-blue-50/80 text-blue-600 flex items-center justify-center shrink-0">
            {React.isValidElement(Icon) ? Icon : <Icon className="w-4 h-4" />}
          </div>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-base font-medium text-slate-800 leading-snug truncate">
              {title}
            </h1>
            {badge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-normal bg-emerald-50 text-emerald-600 border border-emerald-200/60 shrink-0">
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-slate-400 font-light mt-0.5 leading-relaxed truncate sm:whitespace-normal">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {actions && (
        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          {actions}
        </div>
      )}
    </div>
  );
}

const AdminPageHeader = memo(AdminPageHeaderComponent);
export default AdminPageHeader;
