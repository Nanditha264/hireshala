import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Users,
  UserCheck,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const StatCard = memo(
  ({
    label,
    value,
    subtext,
    icon: Icon,
    iconColor,
    iconBg,
    iconBorder,
    badgeBg,
    accentGradient,
    loading,
    onClick,
  }) => (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick?.();
        }
      }}
      className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between min-h-[110px] sm:min-h-[125px] relative overflow-hidden group cursor-pointer"
    >
      {/* Top Accent Line */}
      <div
        className={`absolute top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r ${accentGradient} opacity-95`}
      />

      {/* Top Row: Label & Styled Icon */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-500 text-xs sm:text-sm font-semibold tracking-wide truncate">
          {label}
        </span>

        <div className="flex items-center gap-1.5">
          <div
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconBg} ${iconColor} border ${iconBorder} shadow-2xs`}
          >
            <Icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
          </div>
        </div>
      </div>

      {/* Bottom Row: Large Value & Status Badge + Arrow */}
      <div className="flex items-end justify-between gap-2 mt-3.5 sm:mt-4">
        {loading ? (
          <div className="h-8 sm:h-9 w-14 sm:w-18 bg-slate-100 animate-pulse rounded-lg" />
        ) : (
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-none">
            {value}
          </span>
        )}
        <div className="flex items-center gap-1.5 shrink-0">
          {subtext && (
            <span
              className={`text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full ${badgeBg} ${iconColor} border border-current/10`}
            >
              {subtext}
            </span>
          )}

        </div>
      </div>
    </div>
  )
);
StatCard.displayName = "StatCard";

const DashboardStats = ({ stats, loading }) => {
  const navigate = useNavigate();

  const cards = [
    {
      label: "Active Opportunities",
      value: stats?.activeOpportunities ?? 0,
      subtext: "Live Listings",
      icon: Briefcase,
      iconColor: "text-[#003996]",
      iconBg: "bg-blue-50/90",
      iconBorder: "border-blue-100",
      badgeBg: "bg-blue-50",
      accentGradient: "from-[#003996] to-[#005DF6]",
      onClick: () => {
        const el = document.getElementById("recent-opportunities-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Total Applications",
      value: stats?.totalApplications ?? 0,
      subtext: "Applicants",
      icon: Users,
      iconColor: "text-[#7C3AED]",
      iconBg: "bg-purple-50/90",
      iconBorder: "border-purple-100",
      badgeBg: "bg-purple-50",
      accentGradient: "from-[#7C3AED] to-purple-500",
      onClick: () => navigate("/recruiter/applications"),
    },
    {
      label: "Shortlisted",
      value: stats?.shortlisted ?? 0,
      subtext: "In Review",
      icon: UserCheck,
      iconColor: "text-[#D97706]",
      iconBg: "bg-amber-50/90",
      iconBorder: "border-amber-100",
      badgeBg: "bg-amber-50",
      accentGradient: "from-[#EA580C] to-amber-500",
      onClick: () => navigate("/recruiter/shortlisted"),
    },
    {
      label: "Selected",
      value: stats?.selected ?? 0,
      subtext: "Hired",
      icon: CheckCircle2,
      iconColor: "text-[#059669]",
      iconBg: "bg-emerald-50/90",
      iconBorder: "border-emerald-100",
      badgeBg: "bg-emerald-50",
      accentGradient: "from-[#059669] to-emerald-400",
      onClick: () => navigate("/recruiter/applications?status=Selected"),
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 md:gap-5 w-full">
      {cards.map((card) => (
        <StatCard
          key={card.label}
          label={card.label}
          value={card.value}
          subtext={card.subtext}
          icon={card.icon}
          iconColor={card.iconColor}
          iconBg={card.iconBg}
          iconBorder={card.iconBorder}
          badgeBg={card.badgeBg}
          accentGradient={card.accentGradient}
          loading={loading}
          onClick={card.onClick}
        />
      ))}
    </div>
  );
};

export default memo(DashboardStats);
