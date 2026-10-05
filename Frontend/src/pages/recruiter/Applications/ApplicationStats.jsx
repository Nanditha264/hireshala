import { FileText, Send, UserCheck, CheckCircle2 } from "lucide-react";

const ApplicationStats = ({ stats, loading = false }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 animate-pulse"
          >
            <div className="h-4 w-24 bg-slate-100 rounded mb-3" />
            <div className="h-8 w-12 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  const totalApplications = stats?.totalApplications ?? stats?.totalApplicant ?? stats?.total ?? 5;
  const appliedCount = stats?.applied ?? stats?.newApplicant ?? stats?.new ?? 2;
  const shortlistedCount = stats?.shortlisted ?? 1;
  const selectedCount = stats?.selected ?? stats?.hired ?? 1;

  const cards = [
    {
      label: "Total Applications",
      value: totalApplications,
      topBorder: "border-t-[#2563EB]",
      icon: FileText,
      iconBg: "bg-[#EFF6FF] text-[#2563EB]",
      tag: "Total",
      tagBg: "bg-[#EFF6FF] text-[#2563EB]",
    },
    {
      label: "Applied",
      value: appliedCount,
      topBorder: "border-t-[#9333EA]",
      icon: Send,
      iconBg: "bg-[#F3E8FF] text-[#9333EA]",
      tag: "Applicants",
      tagBg: "bg-[#F3E8FF] text-[#9333EA]",
    },
    {
      label: "Shortlisted",
      value: shortlistedCount,
      topBorder: "border-t-[#F59E0B]",
      icon: UserCheck,
      iconBg: "bg-[#FEF3C7] text-[#D97706]",
      tag: "In Review",
      tagBg: "bg-[#FEF3C7] text-[#D97706]",
    },
    {
      label: "Selected",
      value: selectedCount,
      topBorder: "border-t-[#10B981]",
      icon: CheckCircle2,
      iconBg: "bg-[#ECFDF5] text-[#059669]",
      tag: "Hired",
      tagBg: "bg-[#ECFDF5] text-[#059669]",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {cards.map((card, idx) => {
        const IconComponent = card.icon;
        return (
          <div
            key={idx}
            className={`relative bg-white rounded-2xl border border-slate-200/80 border-t-[3.5px] ${card.topBorder} p-5 shadow-sm transition-all hover:shadow-md flex flex-col justify-between`}
          >
            {/* Top Row: Label & Icon */}
            <div className="flex items-center justify-between gap-2">
              <p className="text-slate-500 font-semibold text-xs sm:text-sm tracking-wide">
                {card.label}
              </p>
              <div className={`p-2.5 rounded-xl ${card.iconBg} shrink-0 flex items-center justify-center`}>
                <IconComponent className="w-5 h-5" />
              </div>
            </div>

            {/* Bottom Row: Big Count & Tag Badge */}
            <div className="flex items-end justify-between gap-2 mt-4">
              <p className="text-slate-900 font-extrabold text-2xl sm:text-3xl leading-none">
                {card.value}
              </p>
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${card.tagBg}`}>
                {card.tag}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ApplicationStats;
