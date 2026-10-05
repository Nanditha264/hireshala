import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Users,
  UserCheck,
  CheckCircle2,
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
      onClick={onClick}
      className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-3 xs:p-4 sm:p-5 lg:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-md hover:border-gray-200 transition-all duration-200 flex flex-col justify-between min-h-[96px] xs:min-h-[110px] sm:min-h-[125px] relative overflow-hidden group cursor-pointer"
    >
      {/* Top Accent Line */}
      <div
        className={`absolute top-0 left-0 right-0 h-[3px] sm:h-1 bg-gradient-to-r ${accentGradient} opacity-90`}
      />

      {/* Top Row: Label & Styled Icon */}
      <div className="flex items-center justify-between gap-1.5 sm:gap-3">
        <span className="text-[#64748B] text-[11px] xs:text-xs sm:text-sm font-semibold tracking-normal truncate">
          {label}
        </span>

        <div
          className={`w-7 h-7 xs:w-8 xs:h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${iconBg} ${iconColor} border ${iconBorder} shadow-xs`}
        >
          <Icon className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-5 sm:h-5" strokeWidth={2.2} />
        </div>
      </div>

      {/* Bottom Row: Large Value & Status Badge */}
      <div className="flex items-baseline justify-between gap-1 sm:gap-2 mt-2 sm:mt-3">
        {loading ? (
          <div className="h-7 sm:h-9 w-12 sm:w-16 bg-gray-200 animate-pulse rounded" />
        ) : (
          <span className="text-xl xs:text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-tight">
            {value}
          </span>
        )}
        {subtext && (
          <span
            className={`text-[9px] xs:text-[10px] sm:text-xs font-semibold px-1.5 xs:px-2 sm:px-2.5 py-0.5 rounded-full ${badgeBg} ${iconColor} shrink-0 truncate max-w-[85px] xs:max-w-[105px] sm:max-w-none`}
          >
            {subtext}
          </span>
        )}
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
      value: stats.activeOpportunities,
      subtext: "Live Listings",
      icon: Briefcase,
      iconColor: "text-[#1E40AF]",
      iconBg: "bg-blue-50",
      iconBorder: "border-blue-100",
      badgeBg: "bg-blue-50",
      accentGradient: "from-[#1E40AF] to-[#2563EB]",
      onClick: () => {
        const el = document.getElementById("recent-opportunities-section");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      label: "Total Applications",
      value: stats.totalApplications,
      subtext: "Applicants",
      icon: Users,
      iconColor: "text-[#7C3AED]",
      iconBg: "bg-purple-50/90",
      iconBorder: "border-purple-100",
      badgeBg: "bg-purple-50",
      accentGradient: "from-[#7C3AED] to-purple-500",
      onClick: () => navigate("/recruiter/candidates"),
    },
    {
      label: "Shortlisted",
      value: stats.shortlisted,
      subtext: "In Review",
      icon: UserCheck,
      iconColor: "text-[#D97706]",
      iconBg: "bg-amber-50/90",
      iconBorder: "border-amber-100",
      badgeBg: "bg-amber-50",
      accentGradient: "from-[#EA580C] to-amber-500",
      onClick: () => navigate("/recruiter/candidates?status=shortlisted"),
    },
    {
      label: "Selected",
      value: stats.selected,
      subtext: "Hired",
      icon: CheckCircle2,
      iconColor: "text-[#059669]",
      iconBg: "bg-emerald-50/90",
      iconBorder: "border-emerald-100",
      badgeBg: "bg-emerald-50",
      accentGradient: "from-[#059669] to-emerald-400",
      onClick: () => navigate("/recruiter/candidates?status=selected"),
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 xs:gap-3.5 sm:gap-4 md:gap-5 w-full">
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
