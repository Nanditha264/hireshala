import React from "react";

const ShortlistedHeader = () => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
            Shortlisted Candidates
          </h1>
        </div>
        <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-2xl">
          Manage candidates shortlisted for your jobs and internships.
        </p>
      </div>
    </div>
  );
};

export { ShortlistedHeader };
export default ShortlistedHeader;
