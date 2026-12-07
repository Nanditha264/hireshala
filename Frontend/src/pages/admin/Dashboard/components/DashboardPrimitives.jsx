import { memo } from "react";
import {
  Users,
  Building2,
  Landmark,
  Zap,
  FileText,
  Check,
  Activity,
  ShieldCheck,
  IndianRupee,
  Receipt,
  Briefcase,
  Clock,
  GraduationCap,
  UserPlus,
  Mail,
  TrendingUp,
  ShieldAlert,
  AlertTriangle,
  Rocket,
  ArrowRight,
  Sparkles,
  Compass,
} from "lucide-react";

const ICON_MAP = {
  users: Users,
  building: Building2,
  landmark: Landmark,
  zap: Zap,
  fileText: FileText,
  check: Check,
  activity: Activity,
  shieldCheck: ShieldCheck,
  rupee: IndianRupee,
  receipt: Receipt,
  briefcase: Briefcase,
  clock: Clock,
  graduationCap: GraduationCap,
  userPlus: UserPlus,
  mail: Mail,
  trendingUp: TrendingUp,
  shieldAlert: ShieldAlert,
  alertTriangle: AlertTriangle,
  rocket: Rocket,
  sparkles: Sparkles,
  compass: Compass,
};

const ICON_TONE_CLASSES = {
  blue: "bg-blue-50 text-blue-600 border-blue-100/80",
  emerald: "bg-emerald-50 text-emerald-600 border-emerald-100/80",
  amber: "bg-amber-50 text-amber-600 border-amber-100/80",
  purple: "bg-purple-50 text-purple-600 border-purple-100/80",
  rose: "bg-rose-50 text-rose-600 border-rose-100/80",
  slate: "bg-slate-100 text-slate-600 border-slate-200/80",
};

const BADGE_TONE_CLASSES = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  blue: "bg-blue-50 text-blue-700 border-blue-200/70",
  amber: "bg-amber-50 text-amber-700 border-amber-200/70",
  purple: "bg-purple-50 text-purple-700 border-purple-200/70",
  rose: "bg-rose-50 text-rose-700 border-rose-200/70",
  slate: "bg-slate-100 text-slate-600 border-slate-200/80",
};

const SUBTEXT_TONE_CLASSES = {
  emerald: "text-emerald-600",
  amber: "text-amber-600",
  blue: "text-blue-600",
  slate: "text-slate-400",
};

export const DashboardIcon = memo(function DashboardIcon({
  name,
  tone = "blue",
  size = 15,
  className = "",
}) {
  const IconComp = ICON_MAP[name] || FileText;
  const toneCls = ICON_TONE_CLASSES[tone] || ICON_TONE_CLASSES.blue;
  return (
    <div
      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${toneCls} ${className}`}
    >
      <IconComp size={size} strokeWidth={1.85} />
    </div>
  );
});
export const StatusBadge = memo(function StatusBadge({ label, tone = "emerald" }) {
  const text = typeof label === "object" && label !== null ? label.label : label;
  const resolvedTone = typeof label === "object" && label !== null ? label.tone || tone : tone;
  if (!text) return null;
  const cls = BADGE_TONE_CLASSES[resolvedTone] || BADGE_TONE_CLASSES.slate;
  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium border ${cls}`}
    >
      {text}
    </span>
  );
});

export const SectionHeader = memo(function SectionHeader({
  id,
  title,
  subtitle,
  rightText,
  rightTone = "slate",
  rightAction,
}) {
  let rightColor = "text-slate-400";

  if (rightTone === "emerald") {
    rightColor = "text-emerald-600";
  } else if (rightTone === "amber") {
    rightColor = "text-amber-600";
  } else if (rightTone === "blue") {
    rightColor = "text-[#1565D8]";
  }

  let rightContent = null;

  if (rightAction) {
    rightContent = (
      <button
        type="button"
        onClick={rightAction.onClick}
        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1565D8] hover:text-[#012C95] hover:underline cursor-pointer self-start sm:self-auto"
      >
        <span>{rightAction.label}</span>
        <ArrowRight size={12} />
      </button>
    );
  } else if (rightText) {
    rightContent = (
      <span className={`text-[11px] font-medium ${rightColor} self-start sm:self-auto`}>
        {rightText}
      </span>
    );
  }

  return (
    <div
      id={id}
      className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 scroll-mt-20"
    >
      <div>
        <h2 className="text-[13.5px] sm:text-[14px] font-semibold text-slate-800 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[11px] font-normal text-slate-400 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
      {rightContent}
    </div>
  );
});

function KpiCardHeader({ icon, iconTone, badge, compact }) {
  return (
    <div
      className={`flex items-start ${
        icon ? "justify-between" : "justify-end"
      } gap-2 ${compact ? "mb-1.5" : "mb-2.5"}`}
    >
      {icon && <DashboardIcon name={icon} tone={iconTone} />}
      {badge && <StatusBadge label={badge.label} tone={badge.tone} />}
    </div>
  );
}

function KpiCardValueFirst({ compact, value, label, subtext, subtextTone, footer }) {
  return (
    <div>
      <div
        className={`${
          compact ? "text-[17px] sm:text-[18px]" : "text-[18px] sm:text-[19px]"
        } font-bold text-slate-900 tracking-tight leading-tight tabular-nums`}
      >
        {value}
      </div>
      <div
        className={`${compact ? "text-[10.5px]" : "text-[11px]"} font-medium text-slate-600 leading-snug mt-1`}
      >
        {label}
      </div>
      {subtext && (
        <p
          className={`${compact ? "text-[10px]" : "text-[10.5px]"} font-medium leading-snug mt-5 ${
            SUBTEXT_TONE_CLASSES[subtextTone] || "text-slate-400"
          }`}
        >
          {subtext}
        </p>
      )}
      {footer && (
        <p className="text-[10.5px] text-slate-400 font-normal mt-2 pt-2 border-t border-slate-100">
          {footer}
        </p>
      )}
    </div>
  );
}

function KpiCardLabelFirst({ compact, icon, badge, label, value, subtext, subtextTone }) {
  return (
    <div className="flex flex-col justify-start">
      <div className="flex items-start justify-between gap-1">
        <div
          className={`${compact ? "text-[9.5px]" : "text-[10px]"} font-medium text-slate-600 leading-snug`}
          title={label}
        >
          {label}
        </div>
        {!icon && badge && (
          <div className="shrink-0">
            <StatusBadge label={badge.label} tone={badge.tone} />
          </div>
        )}
      </div>
      <div
        className={`${
          compact ? "text-[14px] sm:text-[15px]" : "text-[15px] sm:text-[16px]"
        } font-bold text-slate-900 tracking-tight leading-tight tabular-nums mt-4`}
      >
        {value}
      </div>
      {subtext && (
        <p
          className={`${compact ? "text-[9px]" : "text-[9.5px]"} mt-3 font-medium leading-snug ${
            SUBTEXT_TONE_CLASSES[subtextTone] || "text-slate-400"
          }`}
          title={subtext}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}

export const KpiCard = memo(function KpiCard({
  icon,
  iconTone = "blue",
  badge,
  label,
  value,
  subtext,
  subtextTone = "slate",
  footer,
  valueFirst = false,
  compact = false,
}) {
  const showTopHeader = Boolean(icon || (badge && valueFirst));

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 ${
        compact ? "p-3.5" : "px-3.5 py-4"
      } shadow-2xs hover:border-slate-300/80 transition-colors flex flex-col justify-between`}
    >
      {showTopHeader && (
        <KpiCardHeader
          icon={icon}
          iconTone={iconTone}
          badge={badge}
          compact={compact}
        />
      )}

      {valueFirst ? (
        <KpiCardValueFirst
          compact={compact}
          value={value}
          label={label}
          subtext={subtext}
          subtextTone={subtextTone}
          footer={footer}
        />
      ) : (
        <KpiCardLabelFirst
          compact={compact}
          icon={icon}
          badge={badge}
          label={label}
          value={value}
          subtext={subtext}
          subtextTone={subtextTone}
        />
      )}
    </div>
  );
});

export const ProgressBar = memo(function ProgressBar({
  percent = 0,
  color = "#1D63ED",
  height = "h-2",
}) {
  const clamped = Math.min(100, Math.max(0, Number(percent) || 0));
  return (
    <div className={`w-full ${height} bg-slate-100 rounded-full overflow-hidden`}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${clamped}%`, backgroundColor: color }}
      />
    </div>
  );
});

export const DashboardCard = memo(function DashboardCard({
  title,
  subtitle,
  action,
  summaryMetrics,
  footnote,
  children,
  className = "",
}) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs ${className}`}
    >
      {(title || action) && (
        <div className="flex items-start justify-between gap-2 mb-3.5">
          <div>
            {title && <h3 className="text-[13px] font-semibold text-slate-800">{title}</h3>}
            {subtitle && <p className="text-[11px] text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}

      {summaryMetrics && summaryMetrics.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-3.5 mb-3.5 border-b border-slate-100">
          {summaryMetrics.map((m) => (
            <div key={m.label}>
              <div className="text-[11px] text-slate-400">{m.label}</div>
              <div
                className={`text-[15px] font-semibold mt-0.5 tabular-nums ${
                  m.valueClassName || "text-slate-800"
                }`}
              >
                {m.value}
              </div>
            </div>
          ))}
        </div>
      )}

      {children}

      {footnote && (
        <p className="text-[10.5px] text-slate-400 mt-3 leading-relaxed">{footnote}</p>
      )}
    </div>
  );
});

const getTableCellPadding = (index, columnCount) => {
  if (index === 0) return "pr-4";
  if (index === columnCount - 1) return "pl-4";
  return "px-3.5";
};

export const DashboardDataTable = memo(function DashboardDataTable({
  columns = [],
  rows = [],
  rowKey,
  minWidthClass = "",
}) {
  return (
    <div className="overflow-x-auto">
      <table className={`w-full text-left border-collapse ${minWidthClass}`}>
        <thead>
          <tr className="border-b border-slate-200/80 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {columns.map((col, idx) => (
              <th
                key={col.key || idx}
                className={`py-2 ${getTableCellPadding(
                  idx,
                  columns.length
                )} ${col.headerClassName || ""}`}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-[11.5px]">
          {rows.map((row, rIdx) => (
            <tr
              key={rowKey ? rowKey(row, rIdx) : rIdx}
              className="hover:bg-slate-50/70 transition-colors"
            >
              {columns.map((col, cIdx) => (
                <td
                  key={col.key || cIdx}
                  className={`py-2.5 ${getTableCellPadding(
                    cIdx,
                    columns.length
                  )} ${col.cellClassName || "text-slate-600"}`}
                >
                  {col.render ? col.render(row, rIdx) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

export const DistributionCard = memo(function DistributionCard({
  title,
  subtitle,
  items = [],
}) {
  return (
    <DashboardCard title={title} subtitle={subtitle}>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="space-y-1">
            <div className="flex items-center justify-between text-[11.5px]">
              <span className="text-slate-600 font-medium">{item.label}</span>
              <span className="font-semibold text-slate-800 tabular-nums">{item.count}</span>
            </div>
            <ProgressBar percent={item.percent} color={item.color} height="h-1.5" />
          </div>
        ))}
      </div>
    </DashboardCard>
  );
});

export const ActionQueueCard = memo(function ActionQueueCard({
  title,
  items = [],
  onSelect,
}) {
  return (
    <DashboardCard title={title}>
      <div className="divide-y divide-slate-100">
        {items.map((item) => (
          <button
            key={item.title}
            type="button"
            onClick={() => onSelect?.(item.path)}
            className="w-full py-2 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <DashboardIcon name={item.icon} tone={item.tone} />
              <div className="min-w-0">
                <div className="text-[11.5px] font-medium text-slate-800 truncate">
                  {item.title}
                </div>
                <div className="text-[10.5px] text-slate-400 truncate">
                  {item.subtitle}
                </div>
              </div>
            </div>
            <span className="text-[12px] font-semibold text-slate-800 shrink-0 tabular-nums">
              {item.count}
            </span>
          </button>
        ))}
      </div>
    </DashboardCard>
  );
});

export const SimpleKpiCard = memo(function SimpleKpiCard({
  label,
  value,
  subtext,
  labelClassName = "text-slate-600",
  valueClassName = "text-slate-900",
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs flex flex-col justify-between min-w-0">
      <div className={`text-[11.5px] font-medium leading-snug ${labelClassName}`}>{label}</div>
      <div className={`text-lg sm:text-xl font-bold tracking-tight mt-2 tabular-nums ${valueClassName}`}>
        {value}
      </div>
      {subtext && <div className="text-[11px] text-slate-500 mt-1 leading-snug">{subtext}</div>}
    </div>
  );
});

export const SimpleKpiGrid = memo(function SimpleKpiGrid({ items, className }) {
  return (
    <div className={className}>
      {items.map((item) => (
        <SimpleKpiCard
          key={item.id}
          label={item.label}
          value={item.value}
          subtext={item.subtext}
          labelClassName={item.labelClassName}
          valueClassName={item.valueClassName}
        />
      ))}
    </div>
  );
});
