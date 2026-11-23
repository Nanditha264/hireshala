import { memo } from "react";
import { LayoutGrid, Briefcase, GraduationCap, Sparkles } from "lucide-react";

const VacancyStatsCards = ({ stats }) => {
  const statItems = [
    {
      id: "total",
      label: "Total Active Vacancies",
      value: stats?.totalActive ?? 13,

    },
    {
      id: "jobs",
      label: "Active Job Vacancies",
      value: stats?.activeJobs ?? 7,

    },
    {
      id: "internships",
      label: "Active Internship Vacancies",
      value: stats?.activeInternships ?? 3,

    },
    {
      id: "premium",
      label: "Active Premium Opportunities",
      value: stats?.activePremium ?? 3,

    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-['Inter',sans-serif]">
      {statItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.id}
            className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 flex items-center justify-between shadow-2xs hover:shadow-xs transition-all"
          >
            <div>
              <p className="text-xs font-semibold text-[#64748B] select-none">
                {item.label}
              </p>
              <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] leading-none">
                {item.value}
              </h3>
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default memo(VacancyStatsCards);

