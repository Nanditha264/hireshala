import React, { memo } from "react";
import { useNavigate } from "react-router-dom";
import OpportunityCard from "./OpportunityCard";

const RecentOpportunities = ({
  opportunities,
  loading,
  onApplications,
  onEdit,
  onClose,
  onReopen,
  onDelete,
}) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-7 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex flex-col gap-6 w-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg sm:text-[20px] font-bold text-[#111827]">
          Recent Jobs & Internships
        </h2>
        <button
          type="button"
          onClick={() => navigate("/recruiter/jobs")}
          className="border border-gray-200 text-[#374151] hover:bg-gray-50 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer"
        >
          View All
        </button>
      </div>

      {/* List of Opportunities */}
      <div className="flex flex-col gap-4">
        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2].map((n) => (
              <div
                key={n}
                className="border border-gray-100 rounded-xl p-5 bg-gray-50/50 animate-pulse flex flex-col gap-3"
              >
                <div className="h-5 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded w-1/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : opportunities.length === 0 ? (
          <div className="text-center py-8 text-gray-500 text-sm">
            No recent jobs or internships found.
          </div>
        ) : (
          opportunities.slice(0, 5).map((item) => (
            <OpportunityCard
              key={item.id}
              item={item}
              onApplications={onApplications}
              onEdit={onEdit}
              onClose={onClose}
              onReopen={onReopen}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default memo(RecentOpportunities);
