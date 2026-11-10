import React from "react";
import { Briefcase } from "lucide-react";
import {
  SectionHeader,
  KpiCard,
  ProgressBar,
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

export default function JobsVacanciesUsersSection() {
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

        {/* Opportunity Status Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-4">
            Opportunity Status Breakdown
          </h3>

          <div className="grid grid-cols-3 gap-4 pb-4 mb-4 border-b border-slate-100">
            <div>
              <div className="text-[11px] text-slate-400">Active Posts</div>
              <div className="text-lg font-bold text-emerald-600 mt-0.5">486</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Expired Posts</div>
              <div className="text-lg font-bold text-amber-600 mt-0.5">74</div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Closed Posts</div>
              <div className="text-lg font-bold text-slate-800 mt-0.5">32</div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Post Type</th>
                  <th className="py-2.5 px-4">Total Posts</th>
                  <th className="py-2.5 px-4">Free Posts</th>
                  <th className="py-2.5 px-4">Premium Posts</th>
                  <th className="py-2.5 px-4">Active</th>
                  <th className="py-2.5 pl-4">Applications</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {OPPORTUNITY_STATUS_ROWS.map((row) => (
                  <tr key={row.type} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-800">{row.type}</td>
                    <td className="py-3 px-4 text-slate-700">{row.totalPosts}</td>
                    <td className="py-3 px-4 text-slate-700">{row.freePosts}</td>
                    <td className="py-3 px-4 text-slate-700">{row.premiumPosts}</td>
                    <td className="py-3 px-4 text-slate-700 font-medium">{row.active}</td>
                    <td className="py-3 pl-4 font-semibold text-slate-800">{row.applications}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-400 mt-3">
            *Illustrative figure only; reconcile post totals and active counts against actual records.
          </p>
        </div>
      </section>

      {/* 05. Live Vacancies on HireShala Portal */}
      <section className="space-y-4">
        <SectionHeader
          title="05. Live Vacancies on HireShala Portal"
          subtitle="Actual open positions across published and active opportunities"
          rightText="Live inventory"
          rightTone="emerald"
        />

        {/* Highlight Banner Card */}
        <div className="bg-blue-50/60 border border-blue-200/80 rounded-xl p-5 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-blue-600 block">
              Total Live Vacancies
            </span>
            <div className="text-2xl sm:text-3xl font-bold text-blue-700 mt-1 tracking-tight">
              2,100
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Total available openings across all live opportunities
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Briefcase size={20} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIVE_VACANCY_KPI_CARDS.map((card) => (
            <KpiCard key={card.id} {...card} valueFirst />
          ))}
        </div>

        {/* Distributions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900">
              Vacancy Type Distribution
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5 mb-4">
              Fresher and experienced are included within full-time vacancies
            </p>
            <div className="space-y-3.5">
              {VACANCY_TYPE_DISTRIBUTION.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-700 font-medium">{item.label}</span>
                    <span className="font-bold text-slate-800">{item.count}</span>
                  </div>
                  <ProgressBar percent={item.percent} color={item.color} height="h-1.5" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900">
              Work Mode Vacancy Distribution
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5 mb-4">
              Illustrative opening count
            </p>
            <div className="space-y-3.5">
              {WORK_MODE_DISTRIBUTION.map((item) => (
                <div key={item.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-700 font-medium">{item.label}</span>
                    <span className="font-bold text-slate-800">{item.count}</span>
                  </div>
                  <ProgressBar percent={item.percent} color={item.color} height="h-1.5" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vacancy Inventory Management */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Vacancy Inventory Management
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Vacancy Metric</th>
                  <th className="py-2.5 px-4">Count</th>
                  <th className="py-2.5 pl-4">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {VACANCY_INVENTORY_ROWS.map((row) => (
                  <tr key={row.metric} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-800">{row.metric}</td>
                    <td className="py-3 px-4 font-semibold text-slate-800">{row.count}</td>
                    <td className="py-3 pl-4 text-slate-500">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
            Important: Vacancy counts must sum the number_of_openings field for active, published, non-expired jobs and internships. Fresher and experienced figures are subdivisions of full-time vacancies and must not be added again to the total. Subtract filled positions only where the remaining openings field is maintained.
          </p>
        </div>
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

        {/* Candidate Opportunity Preferences */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-3">
            Candidate Opportunity Preferences
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-2.5 pr-4">Category</th>
                  <th className="py-2.5 px-4">Candidates</th>
                  <th className="py-2.5 pl-4">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {CANDIDATE_PREFERENCES_ROWS.map((row) => (
                  <tr key={row.category} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3 pr-4 font-semibold text-slate-800">{row.category}</td>
                    <td className="py-3 px-4 text-slate-700">{row.candidates}</td>
                    <td className="py-3 pl-4 text-slate-600">{row.share}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Platform Activity Summary */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-2xs">
          <h3 className="text-sm font-bold text-slate-900 mb-4">
            Platform Activity Summary
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-5 gap-x-6">
            {PLATFORM_ACTIVITY_SUMMARY.map((item) => (
              <div key={item.label}>
                <div className="text-[11px] text-slate-400">{item.label}</div>
                <div className="text-base font-bold text-slate-900 mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

