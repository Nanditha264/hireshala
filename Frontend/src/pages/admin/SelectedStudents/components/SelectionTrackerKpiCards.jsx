export default function SelectionTrackerKpiCards({ stats, loading = false }) {
  const cards = [
    {
      title: "Total Students Selected",
      value: stats.totalUnique,
    },
    {
      title: "Selected Today",
      value: stats.todayUnique,
    },
    {
      title: "Selected This Month",
      value: stats.monthUnique,
    },
    {
      title: "Selected This Year",
      value: stats.yearUnique,
    },
    {
      title: "Average Offered",
      value: stats.avgOfferedDisplay,
      subtitle: stats.avgOfferedSubtitle,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pb-6">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
        >
          <div>
            <span
              className="text-xs font-semibold text-slate-500 block"
              title={card.title}
            >
              {card.title}
            </span>
          </div>

          <div className="mt-2.5">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight transition-all duration-200 leading-none">
              {loading ? "—" : card.value}
            </div>
            {card.subtitle && !loading && (
              <div className="text-[10px] text-slate-400 mt-1.5">{card.subtitle}</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
