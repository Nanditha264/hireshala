import React from "react";
import { useNavigate } from "react-router-dom";
import {
  SectionHeader,
  KpiCard,
  DashboardIcon,
  StatusBadge,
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

export default function OperationsMonitoringSection() {
  const navigate = useNavigate();

  const handleQuickAction = (action) => {
    if (action.scrollToId) {
      const el = document.getElementById(action.scrollToId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    if (action.path) {
      navigate(action.path);
    }
  };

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

        {/* Recruiter Plan Performance */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-4">
            Recruiter Plan Performance
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 mb-4 border-b border-slate-100">
            <div>
              <div className="text-[11px] text-slate-400">Free Plan Recruiters</div>
              <div className="text-lg font-bold text-slate-900 mt-0.5">255</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Premium Plan Recruiters</div>
              <div className="text-lg font-bold text-slate-900 mt-0.5">70</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Total Hired Candidates</div>
              <div className="text-lg font-bold text-slate-900 mt-0.5">428</div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Company</th>
                  <th className="py-2.5 px-3">Recruiters</th>
                  <th className="py-2.5 px-3">Total Posts</th>
                  <th className="py-2.5 px-3">Free Posts</th>
                  <th className="py-2.5 px-3">Paid Posts</th>
                  <th className="py-2.5 px-3">Hired</th>
                  <th className="py-2.5 pl-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {RECRUITER_PLAN_COMPANIES.map((row) => (
                  <tr key={row.company} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-800">{row.company}</td>
                    <td className="py-3 px-3 text-slate-700">{row.recruiters}</td>
                    <td className="py-3 px-3 text-slate-700">{row.totalPosts}</td>
                    <td className="py-3 px-3 text-slate-700">{row.freePosts}</td>
                    <td className="py-3 px-3 text-slate-700">{row.paidPosts}</td>
                    <td className="py-3 px-3 font-semibold text-slate-800">{row.hired}</td>
                    <td className="py-3 pl-3">
                      <StatusBadge label={row.status.label} tone={row.status.tone} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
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

        {/* Enquiry Source Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Enquiry Source Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Enquiry Category</th>
                  <th className="py-2.5 px-4">Today</th>
                  <th className="py-2.5 px-4">This Month</th>
                  <th className="py-2.5 px-4">Total</th>
                  <th className="py-2.5 pl-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {ENQUIRY_SOURCE_ROWS.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-800">{row.category}</td>
                    <td className="py-3 px-4 text-slate-700">{row.today}</td>
                    <td className="py-3 px-4 text-slate-700">{row.month}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{row.total}</td>
                    <td className="py-3 pl-4">
                      <StatusBadge label={row.status.label} tone={row.status.tone} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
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

        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            College Partnership Pipeline
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Stage</th>
                  <th className="py-2.5 px-4">Colleges</th>
                  <th className="py-2.5 pl-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {COLLEGE_PIPELINE_ROWS.map((row) => (
                  <tr key={row.stage} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-800">{row.stage}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{row.colleges}</td>
                    <td className="py-3 pl-4 text-slate-500">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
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
          {/* Pending Tasks */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Pending Tasks</h3>
            <div className="divide-y divide-slate-100">
              {PENDING_TASKS_LIST.map((task) => (
                <button
                  key={task.title}
                  type="button"
                  onClick={() => navigate(task.path)}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <DashboardIcon name={task.icon} tone={task.tone} />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-800 truncate">
                        {task.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {task.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-slate-900 shrink-0">
                    {task.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Business Follow-up */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3">Business Follow-up</h3>
            <div className="divide-y divide-slate-100">
              {BUSINESS_FOLLOWUP_LIST.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50/80 px-2 -mx-2 rounded-lg transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <DashboardIcon name={item.icon} tone={item.tone} />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-800 truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-slate-900 shrink-0">
                    {item.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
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
          {/* Recent Admin Activities */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Recent Admin Activities
            </h3>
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
          </div>

          {/* System Health */}
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3">System Health</h3>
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
            </div>
            <p className="text-[11px] text-slate-400 mt-3 pt-2 border-t border-slate-100">
              *Illustrative status only. Actual health checks require server-side monitoring.
            </p>
          </div>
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
              className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-2xs hover:border-blue-300 hover:bg-blue-50/20 transition-all text-left cursor-pointer group"
            >
              <DashboardIcon
                name={action.icon}
                tone="slate"
                size={15}
                className="mb-3 group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-colors"
              />
              <div className="text-xs font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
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

