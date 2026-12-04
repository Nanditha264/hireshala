import { memo } from "react";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

const FILTER_LABELS = {
  All: "All Recruiters",
  Default: "Default Plan",
  ActiveCustom: "Active Custom Plans",
  ExpiredCustom: "Expired Custom Plans",
  Disabled: "Disabled Free Jobs",
  PaidServices: "Purchased Paid Services",
};

const renderPlanTypeBadge = (planType) => {
  if (planType === "Custom") {
    return (
      <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B2E7A] text-[10.5px] font-extrabold">
        Custom
      </span>
    );
  }
  if (planType === "Disabled") {
    return (
      <span className="inline-block px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10.5px] font-extrabold">
        Disabled
      </span>
    );
  }
  return (
    <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[10.5px] font-extrabold">
      Default
    </span>
  );
};

const renderCustomStatusBadge = (planType, customStatusText) => {
  if (planType !== "Custom") {
    return <span className="text-[11px] font-semibold text-slate-400">NA</span>;
  }
  if (customStatusText === "Active") {
    return (
      <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10.5px] font-bold">
        Active
      </span>
    );
  }
  if (customStatusText === "Expired") {
    return (
      <span className="inline-block px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10.5px] font-bold">
        Expired
      </span>
    );
  }
  return (
    <span className="inline-block px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10.5px] font-bold">
      Inactive
    </span>
  );
};

const getUsageBarColor = (pct) => {
  if (pct >= 100) return "bg-rose-600";
  if (pct >= 80) return "bg-amber-500";
  return "bg-[#0B2E7A]";
};

const RecruiterPlansTable = ({
  recruiters,
  loading,
  activeFilter,
  pagination,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  onManageRecruiter,
}) => {
  const page = pagination?.page ?? 1;
  const limit = pagination?.limit ?? rowsPerPage;
  const totalFiltered = pagination?.total ?? recruiters.length;
  const totalAll = pagination?.totalAll ?? totalFiltered;
  const totalPages = pagination?.totalPages ?? 1;
  const startIndex = (page - 1) * limit;

  const renderTableBody = () => {
    if (loading) {
      return (
        <tr>
          <td
            colSpan={14}
            className="py-10 px-4 text-center text-xs text-slate-500"
          >
            Loading recruiter plans...
          </td>
        </tr>
      );
    }

    if (!recruiters.length) {
      return (
        <tr>
          <td
            colSpan={14}
            className="py-8 px-4 text-center text-xs text-slate-500"
          >
            No active recruiters match the selected filter or search query.
          </td>
        </tr>
      );
    }

    return recruiters.map((rec, idx) => {
      const used = Number(rec.freeJobsUsedThisMonth || 0);
      const monthlyLimit = Number(rec.monthlyLimit || 0);
      const pct =
        !rec.isQuotaDisabled && monthlyLimit > 0
          ? Math.min(100, Math.round((used / monthlyLimit) * 100))
          : 0;
      const barColor = getUsageBarColor(pct);

      return (
        <tr
          key={rec._id}
          className="hover:bg-slate-50/90 transition align-middle"
        >
          <td className="py-2.5 px-3 font-semibold text-slate-500">
            {startIndex + idx + 1}
          </td>
          <td className="py-2.5 px-3 font-extrabold text-[#0B2E7A] whitespace-nowrap">
            {rec.uniqueId}
          </td>
          <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">
            {rec.recruiterName}
          </td>
          <td className="py-2.5 px-3 font-medium text-slate-800 whitespace-nowrap">
            {rec.companyName}
          </td>
          <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
            {rec.email}
          </td>
          <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
            {rec.mobile}
          </td>
          <td className="py-2.5 px-3 whitespace-nowrap">
            {renderPlanTypeBadge(rec.planType)}
          </td>
          <td className="py-2.5 px-3">
            {rec.isQuotaDisabled ? (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-rose-700">0 / Disabled</span>
                  <span className="text-[10px] text-slate-500">
                    {used} used
                  </span>
                </div>
                <div className="w-full h-1.5 bg-rose-100 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-rose-400/75 rounded-full" />
                </div>
                <p className="text-[10px] text-rose-600">
                  {rec.disabledNote} · Resets monthly
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-extrabold text-slate-900">
                    {used} / {monthlyLimit} used
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    {pct}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor} rounded-full transition-all duration-300`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400">
                  Resets 1st of every month
                </p>
              </div>
            )}
          </td>
          <td className="py-2.5 px-3 font-bold text-slate-800 whitespace-nowrap">
            {rec.applicationLimitText}
          </td>
          <td className="py-2.5 px-3 text-[11px] text-slate-600 whitespace-nowrap">
            {rec.customValidityText}
          </td>
          <td className="py-2.5 px-3 whitespace-nowrap">
            {renderCustomStatusBadge(rec.planType, rec.customStatusText)}
          </td>
          <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">
            {rec.totalFreeJobsPosted}
          </td>
          <td className="py-2.5 px-3 whitespace-nowrap">
            <span className="font-extrabold text-slate-900">
              {rec.paidJobsTotal} Total
            </span>
            <span className="text-slate-400 mx-1">/</span>
            <span className="font-bold text-emerald-700">
              {rec.paidJobsThisMonth} This Mo
            </span>
          </td>
          <td className="py-2.5 px-3 text-right whitespace-nowrap">
            <button
              type="button"
              onClick={() => onManageRecruiter(rec._id)}
              className="px-3 py-1 rounded-lg bg-[#0B2E7A] hover:bg-[#08225c] text-white text-[11px] font-bold transition cursor-pointer"
            >
              View / Manage
            </button>
          </td>
        </tr>
      );
    });
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden">
      <div className="px-4 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50/60">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-xs sm:text-sm font-extrabold text-slate-900">
            Active Recruiters Directory &amp; Quotas
          </h2>
          <span className="px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#0B2E7A] text-[10.5px] font-bold">
            Filter: {FILTER_LABELS[activeFilter] || "All Recruiters"}
          </span>
        </div>
        <span className="text-[11px] font-semibold text-slate-500">
          Showing {recruiters.length} of {totalFiltered} matching ({totalAll}{" "}
          total)
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1380px]">
          <thead>
            <tr className="bg-[#EEF2F6] border-b border-slate-200 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-600">
              <th className="py-2.5 px-3 whitespace-nowrap">S.No.</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Unique ID</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Recruiter Name</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Company Name</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Email ID</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Mobile No</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Plan Type</th>
              <th className="py-2.5 px-3 whitespace-nowrap min-w-[190px]">
                Free Job Limits (Monthly)
              </th>
              <th className="py-2.5 px-3 whitespace-nowrap">
                Application Limit
              </th>
              <th className="py-2.5 px-3 whitespace-nowrap">Custom Validity</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Custom Status</th>
              <th className="py-2.5 px-3 whitespace-nowrap">
                Total Free Posted
              </th>
              <th className="py-2.5 px-3 whitespace-nowrap">
                Paid Jobs Posted
              </th>
              <th className="py-2.5 px-3 whitespace-nowrap text-right">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/80 text-xs">
            {renderTableBody()}
          </tbody>
        </table>
      </div>

      {!loading && totalFiltered > 0 && (
        <div className="px-4 py-3 border-t border-slate-200 bg-white">
          <CommonPagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={totalFiltered}
            rowsPerPage={limit}
            onPageChange={onPageChange}
            onRowsPerPageChange={onRowsPerPageChange}
            pageSizeOptions={[10, 25, 50, 100]}
            showPageSize
          />
        </div>
      )}
    </section>
  );
};

export default memo(RecruiterPlansTable);
