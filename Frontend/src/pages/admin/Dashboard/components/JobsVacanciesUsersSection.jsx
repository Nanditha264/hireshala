import { memo } from "react";
import { Briefcase } from "lucide-react";
import {
  SectionHeader,
  KpiCard,
  DashboardCard,
  DashboardDataTable,
  DistributionCard,
} from "./DashboardPrimitives";
import {
  JOBS_INTERNSHIP_KPI_CARDS,
  OPPORTUNITY_STATUS_ROWS,
  LIVE_VACANCY_KPI_CARDS,
  VACANCY_TYPE_DISTRIBUTION,
  WORK_MODE_DISTRIBUTION,
  VACANCY_INVENTORY_ROWS,
  CANDIDATE_ACTIVITY_KPI_CARDS,
  CANDIDATE_PREFERENCES_ROWS,
  PLATFORM_ACTIVITY_SUMMARY,
} from "../data/masterDashboardData";

const OPPORTUNITY_COLUMNS = [
  { key: "type", label: "Post Type", cellClassName: "font-semibold text-slate-800" },
  { key: "totalPosts", label: "Total Posts" },
  { key: "freePosts", label: "Free Posts" },
  { key: "premiumPosts", label: "Premium Posts" },
  { key: "active", label: "Active", cellClassName: "text-slate-700 font-medium" },
  { key: "applications", label: "Applications", cellClassName: "font-semibold text-slate-800" },
];

const OPPORTUNITY_SUMMARY = [
  { label: "Active Posts", value: "486", valueClassName: "text-emerald-600" },
  { label: "Expired Posts", value: "74", valueClassName: "text-amber-600" },
  { label: "Closed Posts", value: "32", valueClassName: "text-slate-800" },
];

const VACANCY_INVENTORY_COLUMNS = [
  { key: "metric", label: "Vacancy Metric", cellClassName: "font-semibold text-slate-800" },
  { key: "count", label: "Count", cellClassName: "font-semibold text-slate-800" },
  { key: "description", label: "Description", cellClassName: "text-slate-500" },
];

const PREFERENCES_COLUMNS = [
  { key: "category", label: "Category", cellClassName: "font-semibold text-slate-800" },
  { key: "candidates", label: "Candidates" },
  { key: "share", label: "Share", cellClassName: "text-slate-600" },
];

function JobsVacanciesUsersSection() {
  return (
    <>
      {/* 04. Jobs & Internship Analytics */}
      <section className="space-y-4">
        <SectionHeader
          title="04. Jobs & Internship Analytics"
          subtitle="Recruiter posting activity and opportunity performance"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {JOBS_INTERNSHIP_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>

        <DashboardCard
          title="Opportunity Status Breakdown"
          summaryMetrics={OPPORTUNITY_SUMMARY}
          footnote="*Illustrative figure only; reconcile post totals and active counts against actual records."
        >
          <DashboardDataTable
            columns={OPPORTUNITY_COLUMNS}
            rows={OPPORTUNITY_STATUS_ROWS}
            rowKey={(row) => row.type}
            minWidthClass="min-w-[540px]"
          />
        </DashboardCard>
      </section>

      {/* 05. Live Vacancies on HireShala Portal */}
      <section className="space-y-4">
        <SectionHeader
          title="05. Live Vacancies on HireShala Portal"
          subtitle="Actual open positions across published and active opportunities"
          rightText="Live inventory"
          rightTone="emerald"
        />

        <div className="bg-blue-50/60 border border-blue-200/80 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10.5px] font-semibold uppercase tracking-wider text-blue-600 block">
              Total Live Vacancies
            </span>
            <div className="text-xl sm:text-2xl font-semibold text-blue-600 mt-1 tracking-tight">
              2,100
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Total available openings across all live opportunities
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-slate-700 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Briefcase size={18} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIVE_VACANCY_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} valueFirst />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DistributionCard
            title="Vacancy Type Distribution"
            subtitle="Fresher and experienced are included within full-time vacancies"
            items={VACANCY_TYPE_DISTRIBUTION}
          />
          <DistributionCard
            title="Work Mode Vacancy Distribution"
            subtitle="Illustrative opening count"
            items={WORK_MODE_DISTRIBUTION}
          />
        </div>

        <DashboardCard
          title="Vacancy Inventory Management"
          footnote="Important: Vacancy counts must sum the number_of_openings field for active, published, non-expired jobs and internships. Fresher and experienced figures are subdivisions of full-time vacancies and must not be added again to the total. Subtract filled positions only where the remaining openings field is maintained."
        >
          <DashboardDataTable
            columns={VACANCY_INVENTORY_COLUMNS}
            rows={VACANCY_INVENTORY_ROWS}
            rowKey={(row) => row.metric}
          />
        </DashboardCard>
      </section>

      {/* 06. Candidate Activity & User Management */}
      <section className="space-y-4">
        <SectionHeader
          title="06. Candidate Activity & User Management"
          subtitle="Candidate registrations, preferences and platform engagement"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CANDIDATE_ACTIVITY_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>

        <DashboardCard title="Candidate Opportunity Preferences">
          <DashboardDataTable
            columns={PREFERENCES_COLUMNS}
            rows={CANDIDATE_PREFERENCES_ROWS}
            rowKey={(row) => row.category}
          />
        </DashboardCard>

        <DashboardCard title="Platform Activity Summary">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-5 gap-x-6">
            {PLATFORM_ACTIVITY_SUMMARY.map((item) => (
              <div key={item.label}>
                <div className="text-[11px] text-slate-400">{item.label}</div>
                <div className="text-sm font-semibold text-slate-700 mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </section>
    </>
  );
}

export default memo(JobsVacanciesUsersSection);
