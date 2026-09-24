import { Users, Clock3, UserRoundCheck, CalendarDays } from "lucide-react";

const CandidateStats = ({ stats, loading = false }) => {
  const iconMap = {
    users: Users,
    clock: Clock3,
    userCheck: UserRoundCheck,
    calendar: CalendarDays,
  };

  // If loading, display modern animated skeleton cardss
  if (loading) {
    return (
      <section className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="flex min-h-[6.25rem] w-full items-center gap-3 rounded-2xl border border-[#0F172A]/[0.08] bg-white px-3 py-4 sm:min-h-[6.625rem] sm:gap-4 sm:px-6 sm:py-5 animate-pulse"
          >
            <div className="size-11 rounded-xl bg-slate-100 shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-20 bg-slate-100 rounded" />
              <div className="h-6 w-12 bg-slate-200 rounded" />
            </div>
          </div>
        ))}
      </section>
    );
  }

  // Normalize stats whether passed as array or as key-value object from API
  let normalizedStats = [];

  if (Array.isArray(stats)) {
    normalizedStats = stats;
  } else if (stats && typeof stats === "object") {
    const total =
      stats.totalApplicant ??
      stats.totalApplicants ??
      stats.totalApplications ??
      stats.total ??
      stats.all ??
      0;
    const newCount =
      stats.newApplicant ??
      stats.newApplicants ??
      stats.newApplications ??
      stats.new ??
      0;
    const shortlistedCount =
      stats.shortlisted ??
      stats.shortlistedApplicants ??
      0;
    const interviewsCount =
      stats.interview ??
      stats.interviewsScheduled ??
      stats.interviews ??
      0;

    const padZero = (n) => (Number(n) < 10 && Number(n) >= 0 ? `0${n}` : `${n}`);

    normalizedStats = [
      {
        id: "total",
        label: "TOTAL APPLICANTS",
        value: padZero(total),
        icon: "users",
        iconBackground: "bg-[#EFF6FF]",
        iconColor: "text-[#1748E8]",
      },
      {
        id: "new",
        label: "NEW APPLICANTS",
        value: padZero(newCount),
        icon: "clock",
        iconBackground: "bg-[#F5F0FF]",
        iconColor: "text-[#7C3AED]",
      },
      {
        id: "shortlisted",
        label: "SHORTLISTED",
        value: padZero(shortlistedCount),
        icon: "userCheck",
        iconBackground: "bg-[#ECFDF5]",
        iconColor: "text-[#10B981]",
      },
      {
        id: "interviews",
        label: "INTERVIEWS",
        value: padZero(interviewsCount),
        icon: "calendar",
        iconBackground: "bg-[#FFF9E8]",
        iconColor: "text-[#F59E0B]",
      },
    ];
  }

  return (
    <section className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {normalizedStats.map((stat) => {
        const Icon = iconMap[stat.icon] || Users;
        return (
          <article
            key={stat.id}
            className="flex min-h-[6.25rem] w-full items-center gap-2.5 rounded-2xl border border-[#0F172A]/[0.08] bg-white px-3 py-4 transition-all duration-200 ease-in-out hover:border-[#1748E8] hover:shadow-[0_4px_12px_rgba(23,72,232,0.18)] sm:min-h-[6.625rem] sm:gap-4 sm:px-6 sm:py-5"
          >
            {/* Icon */}
            <div
              className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${stat.iconBackground || "bg-blue-50"}`}
            >
              <Icon
                className={`size-6 ${stat.iconColor || "text-blue-600"}`}
                strokeWidth={1.8}
              />
            </div>
            {/* Statistics content */}
            <div className="min-w-0 flex-1">
              <p className="text-[0.75rem] font-normal leading-tight tracking-tight text-[#94A3B8] sm:tracking-wide uppercase">
                {stat.label}
              </p>
              <p className="mt-2 text-[1.625rem] font-bold leading-none text-[#0F172A] sm:text-3xl">
                {stat.value}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
};

export default CandidateStats;