import { memo } from "react";

const VacancyStatsCards = ({
  stats,
  totalSummary,
  summaryLoading = false,
  summaryError = "",
  onRetrySummary,
  activeCategory = "All",
  onSelectCategory,
}) => {
  const statItems = [
    {
      id: "total",
      categoryValue: "All",
      label: "Total Active Vacancies",
      openings: totalSummary?.totalOpenings,
      postings: totalSummary?.totalVacancies,
      isActive: !activeCategory || activeCategory === "All",
    },
    {
      id: "jobs",
      categoryValue: "Job",
      label: "Active Job Vacancies",
      openings: stats?.jobOpenings ?? 37,
      postings: stats?.activeJobs ?? 7,
      isActive: activeCategory === "Job",
    },
    {
      id: "internships",
      categoryValue: "Internship",
      label: "Active Internship Vacancies",
      openings: stats?.internshipOpenings ?? 9,
      postings: stats?.activeInternships ?? 3,
      isActive: activeCategory === "Internship",
    },
    {
      id: "premium",
      categoryValue: "Premium Opportunity",
      label: "Active Premium Opportunities",
      openings: stats?.premiumOpenings ?? 9,
      postings: stats?.activePremium ?? 3,
      isActive: activeCategory === "Premium Opportunity",
    },
  ];

  const handleCardClick = (catVal) => {
    if (!onSelectCategory) return;
    if (activeCategory === catVal && catVal !== "All") {
      onSelectCategory("All");
    } else {
      onSelectCategory(catVal);
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-['Inter',sans-serif]">
      {statItems.map((item) => (
        <div
          key={item.id}
          onClick={() => handleCardClick(item.categoryValue)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleCardClick(item.categoryValue);
            }
          }}
          className={`rounded-xl p-4 sm:p-5 shadow-2xs cursor-pointer select-none transition-colors duration-150 border-2 ${
            item.isActive
              ? "border-[#2563EB] bg-[#EFF6FF]/30"
              : "border-[#E2E8F0] bg-white hover:border-[#93C5FD] hover:bg-slate-50/50"
          }`}
          title={`Filter by ${item.label}`}
        >
          <p className="text-xs font-semibold text-[#64748B] select-none">
            {item.label}
          </p>
          {item.id === "total" && summaryLoading ? (
            <p className="mt-2 text-xs text-[#64748B]" role="status">
              Loading vacancy summary...
            </p>
          ) : item.id === "total" && summaryError ? (
            <div className="mt-2 flex items-center gap-2">
              <p className="text-xs text-red-600" role="alert">
                {summaryError}
              </p>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onRetrySummary?.();
                }}
                className="text-xs font-semibold text-[#2563EB] underline"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="mt-1.5 flex items-baseline gap-1.5">
              <h3 className="text-2xl font-bold tracking-tight text-[#0F172A] leading-none">
                {item.openings}
              </h3>
              <span className="text-[11px] font-medium text-[#64748B]">
                openings
              </span>
              <span className="text-[11px] font-medium text-[#94A3B8]">
                · {item.postings} {item.postings === 1 ? "vacancy" : "vacancies"}
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default memo(VacancyStatsCards);
