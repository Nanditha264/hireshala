const CandidateStats = ({ stats, loading = false }) => {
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

  const shortlistedCount =
    stats?.shortlisted ?? stats?.shortlistedApplicants ?? 3;
  const jobsCount = stats?.totalJobs ?? stats?.jobs ?? 2;
  const internshipsCount =
    stats?.totalInternships ?? stats?.internships ?? 1;
  const activeCount = stats?.active ?? stats?.activeApplicants ?? 3;

  const cards = [
    { label: "Total Shortlisted", value: shortlistedCount },
    { label: "Jobs", value: jobsCount },
    { label: "Internships", value: internshipsCount },
    { label: "Active", value: activeCount },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm transition-all hover:border-slate-300"
        >
          <p className="text-slate-500 font-medium text-xs sm:text-sm">
            {card.label}
          </p>
          <p className="text-slate-900 font-bold text-2xl sm:text-3xl mt-2">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CandidateStats;