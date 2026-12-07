import { memo } from "react";
import { DashboardCard, SimpleKpiGrid } from "./DashboardPrimitives";
import { createEmptyEnquiryManagement } from "../data/masterDashboardData";

const getPendingCount = (row) => {
  if (typeof row?.numericPending === "number" && Number.isFinite(row.numericPending)) {
    return row.numericPending;
  }
  const parsed = Number(String(row?.pending ?? "").replaceAll(",", ""));
  return Number.isFinite(parsed) ? parsed : 0;
};

const formatPendingCount = (row, count) => {
  if (typeof row?.pending === "string" && row.pending.trim() !== "") {
    return row.pending;
  }
  return count.toLocaleString("en-IN");
};

function EnquiryManagementSection({ data }) {
  const payload = data || createEmptyEnquiryManagement();
  const kpis = payload.kpis || [];
  const rows = payload.sources || [];

  return (
    <section id="sec-enquiry-management" className="space-y-4 min-w-0">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          07. Enquiry Management
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Inbound query volume and category-wise source breakdown
        </p>
      </div>

      <SimpleKpiGrid
        items={kpis}
        className="grid grid-cols-1 md:grid-cols-3 gap-3.5"
      />

      <DashboardCard title="Enquiry Source Breakdown" className="min-w-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                <th className="py-2 pr-4">Enquiry Category</th>
                <th className="py-2 px-3">Today</th>
                <th className="py-2 px-3">This Month</th>
                <th className="py-2 px-3">Total</th>
                <th className="py-2 pl-3">Pending Enquiries</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11.5px]">
              {rows.length > 0 ? (
                rows.map((row) => {
                  const pendingCount = getPendingCount(row);
                  const pendingDisplay = formatPendingCount(row, pendingCount);
                  return (
                    <tr key={row.category}>
                      <td className="py-2.5 pr-4 font-semibold text-slate-800 whitespace-nowrap">
                        {row.category}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 tabular-nums">
                        {row.today}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 tabular-nums">
                        {row.thisMonth}
                      </td>
                      <td className="py-2.5 px-3 font-bold text-slate-800 tabular-nums">
                        {row.total}
                      </td>
                      <td className="py-2.5 pl-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-semibold whitespace-nowrap tabular-nums ${
                            pendingCount > 0
                              ? "bg-amber-50 text-[#B45309]"
                              : "bg-emerald-50 text-[#059669]"
                          }`}
                        >
                          {pendingDisplay}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-400">
                    No enquiry records found yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </section>
  );
}

export default memo(EnquiryManagementSection);
