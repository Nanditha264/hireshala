import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  SectionHeader,
  KpiCard,
  DashboardIcon,
  StatusBadge,
  DashboardCard,
  DashboardDataTable,
  ActionQueueCard,
} from "./DashboardPrimitives";
import {
  RECRUITER_ANALYTICS_KPI_CARDS,
  RECRUITER_PLAN_COMPANIES,
  ENQUIRY_KPI_CARDS,
  ENQUIRY_SOURCE_ROWS,
  COLLEGE_PARTNERSHIP_KPI_CARDS,
  COLLEGE_PIPELINE_ROWS,
  PENDING_TASKS_LIST,
  BUSINESS_FOLLOWUP_LIST,
  RECENT_ADMIN_ACTIVITIES,
  SYSTEM_HEALTH_ROWS,
  QUICK_ADMIN_ACTIONS,
} from "../data/masterDashboardData";

const RECRUITER_PLAN_SUMMARY = [
  { label: "Free Plan Recruiters", value: "255" },
  { label: "Premium Plan Recruiters", value: "70" },
  { label: "Total Hired Candidates", value: "428" },
];

const RECRUITER_PLAN_COLUMNS = [
  { key: "company", label: "Company", cellClassName: "font-semibold text-slate-800" },
  { key: "recruiters", label: "Recruiters" },
  { key: "totalPosts", label: "Total Posts" },
  { key: "freePosts", label: "Free Posts" },
  { key: "paidPosts", label: "Paid Posts" },
  { key: "hired", label: "Hired", cellClassName: "font-semibold text-slate-800" },
  {
    key: "status",
    label: "Status",
    render: (row) => <StatusBadge label={row.status.label} tone={row.status.tone} />,
  },
];

const ENQUIRY_SOURCE_COLUMNS = [
  { key: "category", label: "Enquiry Category", cellClassName: "font-semibold text-slate-800" },
  { key: "today", label: "Today" },
  { key: "month", label: "This Month" },
  { key: "total", label: "Total", cellClassName: "font-semibold text-slate-800" },
  {
    key: "status",
    label: "Status",
    render: (row) => <StatusBadge label={row.status.label} tone={row.status.tone} />,
  },
];

const COLLEGE_PIPELINE_COLUMNS = [
  { key: "stage", label: "Stage", cellClassName: "font-semibold text-slate-800" },
  { key: "colleges", label: "Colleges", cellClassName: "font-semibold text-slate-800" },
  { key: "description", label: "Description", cellClassName: "text-slate-500" },
];

function OperationsMonitoringSection() {
  const navigate = useNavigate();

  const handleNavigate = useCallback(
    (path) => {
      if (path) navigate(path);
    },
    [navigate]
  );

  const handleQuickAction = useCallback(
    (action) => {
      if (action.scrollToId) {
        document
          .getElementById(action.scrollToId)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (action.path) navigate(action.path);
    },
    [navigate]
  );

  return (
    <>
      {/* 07. Recruiter & Company Analytics */}
      <section className="space-y-4">
        <SectionHeader
          title="07. Recruiter & Company Analytics"
          subtitle="Employer registrations, verification and hiring activity"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RECRUITER_ANALYTICS_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>

        <DashboardCard
          title="Recruiter Plan Performance"
          summaryMetrics={RECRUITER_PLAN_SUMMARY}
        >
          <DashboardDataTable
            columns={RECRUITER_PLAN_COLUMNS}
            rows={RECRUITER_PLAN_COMPANIES}
            rowKey={(row) => row.company}
            minWidthClass="min-w-[620px]"
          />
        </DashboardCard>
      </section>

      {/* 08. Enquiry Management */}
      <section className="space-y-4">
        <SectionHeader
          title="08. Enquiry Management"
          subtitle="All student, company and service enquiries"
          rightAction={{
            label: "View all enquiries",
            onClick: () => navigate("/admin/contact-us-enquiries"),
          }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ENQUIRY_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>

        <DashboardCard title="Enquiry Source Breakdown">
          <DashboardDataTable
            columns={ENQUIRY_SOURCE_COLUMNS}
            rows={ENQUIRY_SOURCE_ROWS}
            rowKey={(row) => row.category}
            minWidthClass="min-w-[560px]"
          />
        </DashboardCard>
      </section>

      {/* 09. College Partnership Analytics */}
      <section className="space-y-4">
        <SectionHeader
          title="09. College Partnership Analytics"
          subtitle="College, TPO and campus hiring operations"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {COLLEGE_PARTNERSHIP_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} />
          ))}
        </div>

        <DashboardCard title="College Partnership Pipeline">
          <DashboardDataTable
            columns={COLLEGE_PIPELINE_COLUMNS}
            rows={COLLEGE_PIPELINE_ROWS}
            rowKey={(row) => row.stage}
          />
        </DashboardCard>
      </section>

      {/* 10. Pending Actions & Admin Alerts */}
      <section className="space-y-4">
        <SectionHeader
          id="pending-actions"
          title="10. Pending Actions & Admin Alerts"
          subtitle="Important activities that need admin attention"
          rightText="Needs attention"
          rightTone="amber"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ActionQueueCard
            title="Pending Tasks"
            items={PENDING_TASKS_LIST}
            onSelect={handleNavigate}
          />
          <ActionQueueCard
            title="Business Follow-up"
            items={BUSINESS_FOLLOWUP_LIST}
            onSelect={handleNavigate}
          />
        </div>
      </section>

      {/* 11. Admin Activity & System Monitoring */}
      <section className="space-y-4">
        <SectionHeader
          title="11. Admin Activity & System Monitoring"
          subtitle="Recent platform activities and administrative changes"
          rightAction={{
            label: "View full logs",
            onClick: () => navigate("/admin/settings"),
          }}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DashboardCard title="Recent Admin Activities">
            <div className="divide-y divide-slate-100">
              {RECENT_ADMIN_ACTIVITIES.map((act) => (
                <div key={act.title} className="py-2.5 flex items-start gap-2.5">
                  <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${act.dotColor}`} />
                  <div>
                    <div className="text-xs font-semibold text-slate-800">{act.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{act.meta}</div>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>

          <DashboardCard
            title="System Health"
            footnote="*Illustrative status only. Actual health checks require server-side monitoring."
            className="flex flex-col justify-between"
          >
            <div className="divide-y divide-slate-100">
              {SYSTEM_HEALTH_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="text-slate-600">{row.label}</span>
                  {row.type === "badge" ? (
                    <StatusBadge label={row.value} tone={row.tone} />
                  ) : (
                    <span className="font-semibold text-slate-800">{row.value}</span>
                  )}
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>
      </section>

      {/* 12. Quick Admin Actions */}
      <section className="space-y-4">
        <SectionHeader
          title="12. Quick Admin Actions"
          subtitle="Shortcuts to frequently used admin modules"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {QUICK_ADMIN_ACTIONS.map((action) => (
            <button
              key={action.title}
              type="button"
              onClick={() => handleQuickAction(action)}
              className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:border-blue-300 hover:bg-blue-50/20 transition-all text-left cursor-pointer group"
            >
              <DashboardIcon
                name={action.icon}
                tone="slate"
                size={15}
                className="mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-colors"
              />
              <div className="text-[11.5px] font-semibold text-slate-700 group-hover:text-blue-600 transition-colors">
                {action.title}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">{action.subtitle}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-4 pb-2 text-center text-[11px] text-slate-400 border-t border-slate-200/60">
        © 2026 HireShala · Master Admin Dashboard · All rights reserved
      </footer>
    </>
  );
}

export default memo(OperationsMonitoringSection);
