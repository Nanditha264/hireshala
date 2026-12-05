import { memo } from "react";
import { DashboardCard , SimpleKpiGrid} from "./DashboardPrimitives";

const ENQUIRY_KPIS = [
  {
    id: "total-enquiries",
    label: "Total Enquiries",
    value: "8,940",
    valueClassName: "text-slate-900",
  },
  {
    id: "new-pending-enquiries",
    label: "New / Pending Enquiries",
    value: "148",
    valueClassName: "text-[#EA580C]",
  },
  {
    id: "resolved-enquiries",
    label: "Resolved Enquiries",
    value: "8,792",
    valueClassName: "text-[#059669]",
  },
];

const STATUS_STYLES = {
  Pending: "bg-amber-50 text-[#B45309]",
  Active: "bg-emerald-50 text-[#059669]",
  "In Progress": "bg-blue-50 text-[#1D4ED8]",
};

const ENQUIRY_SOURCE_ROWS = [
  {
    category: "Student Contact Us",
    today: "24",
    thisMonth: "312",
    total: "3,420",
    status: "Pending",
  },
  {
    category: "College & TPO",
    today: "6",
    thisMonth: "74",
    total: "890",
    status: "Active",
  },
  {
    category: "Company Enquiries",
    today: "9",
    thisMonth: "118",
    total: "1,240",
    status: "Pending",
  },
  {
    category: "Recruiter Enquiries",
    today: "11",
    thisMonth: "142",
    total: "1,310",
    status: "In Progress",
  },
  {
    category: "Internship Program Enquiry",
    today: "15",
    thisMonth: "196",
    total: "1,180",
    status: "Pending",
  },
  {
    category: "Corporate Launchpad",
    today: "13",
    thisMonth: "168",
    total: "900",
    status: "Pending",
  },
];

function EnquiryManagementSection() {
  return (
    <section id="sec-enquiry-management" className="space-y-4 min-w-0">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          08. Enquiry Management
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Inbound query volume and category-wise source breakdown
        </p>
      </div>

      {/* 3-Column KPI Row — Compact Platform Overview Scale */}
<SimpleKpiGrid
  items={ENQUIRY_KPIS}
  className="grid grid-cols-1 md:grid-cols-3 gap-3.5"
/>

      {/* Enquiry Source Breakdown Table */}
      <DashboardCard
        title="Enquiry Source Breakdown"
        className="min-w-0 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 text-[11px] font-semibold text-slate-500">
                <th className="py-2 pr-4">Enquiry Category</th>
                <th className="py-2 px-3">Today</th>
                <th className="py-2 px-3">This Month</th>
                <th className="py-2 px-3">Total</th>
                <th className="py-2 pl-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11.5px]">
              {ENQUIRY_SOURCE_ROWS.map((row) => (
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
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10.5px] font-semibold whitespace-nowrap ${
                        STATUS_STYLES[row.status] ?? "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>
    </section>
  );
}

export default memo(EnquiryManagementSection);
