const ShortlistedHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Shortlisted Candidates
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Manage candidates shortlisted for your jobs and internships.
        </p>
      </div>
    </div>
  );
};

export default ShortlistedHeader;
