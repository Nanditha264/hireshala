import React from "react";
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
  Award,
  Ban,
  Mail,
  TrendingUp,
  ShieldAlert,
  AlertTriangle,
  Rocket,
  ArrowRight,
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
  award: Award,
  ban: Ban,
  mail: Mail,
  trendingUp: TrendingUp,
  shieldAlert: ShieldAlert,
  alertTriangle: AlertTriangle,
  rocket: Rocket,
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

export function DashboardIcon({ name, tone = "blue", size = 15, className = "" }) {
  const IconComp = ICON_MAP[name] || FileText;
  const toneCls = ICON_TONE_CLASSES[tone] || ICON_TONE_CLASSES.blue;
  return (
    <div
      className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${toneCls} ${className}`}
    >
      <IconComp size={size} strokeWidth={2} />
    </div>
  );
}

export function StatusBadge({ label, tone = "emerald" }) {
  const cls = BADGE_TONE_CLASSES[tone] || BADGE_TONE_CLASSES.slate;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${cls}`}
    >
      {label}
    </span>
  );
}

export function SectionHeader({
  id,
  title,
  subtitle,
  rightText,
  rightTone = "slate",
  rightAction,
}) {
  const rightColor =
    rightTone === "emerald"
      ? "text-emerald-600"
      : rightTone === "amber"
      ? "text-amber-600"
      : rightTone === "blue"
      ? "text-blue-600"
      : "text-slate-400";

  return (
    <div id={id} className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 scroll-mt-20">
      <div>
        <h2 className="text-[15px] font-bold text-slate-900 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
        )}
      </div>
      {rightAction ? (
        <button
          type="button"
          onClick={rightAction.onClick}
          className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline cursor-pointer self-start sm:self-auto"
        >
          <span>{rightAction.label}</span>
          <ArrowRight size={13} />
        </button>
      ) : rightText ? (
        <span className={`text-xs font-medium ${rightColor} self-start sm:self-auto`}>
          {rightText}
        </span>
      ) : null}
    </div>
  );
}

export function KpiCard({
  icon,
  iconTone = "blue",
  badge,
  label,
  value,
  subtext,
  subtextTone = "slate",
  footer,
  valueFirst = false,
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs hover:border-slate-300/80 transition-colors flex flex-col justify-between">
      <div className="flex items-start justify-between gap-2 mb-3">
        <DashboardIcon name={icon} tone={iconTone} />
        {badge && <StatusBadge label={badge.label} tone={badge.tone} />}
      </div>

      {valueFirst ? (
        <div>
          <div className="text-xl font-bold text-slate-900 tracking-tight leading-snug">
            {value}
          </div>
          <div className="text-xs font-semibold text-slate-700 mt-1">
            {label}
          </div>
          {subtext && (
            <p className={`text-[11px] mt-0.5 ${SUBTEXT_TONE_CLASSES[subtextTone] || "text-slate-400"}`}>
              {subtext}
            </p>
          )}
          {footer && (
            <p className="text-[11px] text-slate-500 font-medium mt-2 pt-2 border-t border-slate-100">
              {footer}
            </p>
          )}
        </div>
      ) : (
        <div>
          <div className="text-xs font-medium text-slate-500">{label}</div>
          <div className="text-xl font-bold text-slate-900 tracking-tight mt-1 leading-snug">
            {value}
          </div>
          {subtext && (
            <p className={`text-[11px] mt-1 font-medium ${SUBTEXT_TONE_CLASSES[subtextTone] || "text-slate-400"}`}>
              {subtext}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export function ProgressBar({ percent = 0, color = "#1D63ED", height = "h-2" }) {
  const clamped = Math.min(100, Math.max(0, Number(percent) || 0));
  return (
    <div className={`w-full ${height} bg-slate-100 rounded-full overflow-hidden`}>
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${clamped}%`, backgroundColor: color }}
      />
    </div>
  );
}

