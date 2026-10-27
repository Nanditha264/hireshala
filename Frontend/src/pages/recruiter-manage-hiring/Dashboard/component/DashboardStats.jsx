import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  Users,
  UserCheck,
  CheckCircle2,
} from "lucide-react";

const StatCard = ({
  label,
  value,
  subtext,
  icon: Icon,
  iconColor,
  iconBg,
  iconBorder,
  badgeBg,
  accentGradient,
  onClick,
  loading = false,
}) => {
  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={`group relative bg-white rounded-xl border border-slate-200/80 p-4 transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-2xs hover:shadow-xs hover:border-slate-300 ${
        onClick ? "cursor-pointer active:scale-[0.99]" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-500 tracking-tight">
          {label}
        </span>
      </div>

      <div className="flex items-baseline justify-between gap-2 mt-3">
        {loading ? (
          <div className="h-8 w-16 bg-slate-100 rounded animate-pulse" />
        ) : (
          <span className="text-2xl font-bold text-slate-900 tracking-tight">
            {value}
          </span>
        )}
      </div>
    </div>
  );
};

const DashboardStats = ({ stats, loading = false }) => {
  const navigate = useNavigate();

  const cards = [
    {
      label: "Active Opportunities",
      value: stats?.activeOpportunities ?? 0,
      subtext: "Live on portal",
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
      onClick: () => navigate("/recruiter-manage-hiring/applications"),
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
      onClick: () => navigate("/recruiter-manage-hiring/shortlisted"),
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
      onClick: () => navigate("/recruiter-manage-hiring/applications?status=Selected"),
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
          onClick={card.onClick}
          loading={loading}
        />
      ))}
    </div>
  );
};

export default React.memo(DashboardStats);
