import React, { memo, useState, useMemo } from "react";
import { ChevronsUpDown } from "lucide-react";

const IndividualHrTracker = memo(function IndividualHrTracker({
  hrAccounts = [],
}) {
  const [trackerHr, setTrackerHr] = useState("Ananya Mehta");
  const [trackerPeriod, setTrackerPeriod] = useState("This month");

  const trackerMetrics = useMemo(() => {
    const hr = hrAccounts.find((h) => h.name === trackerHr) || hrAccounts[0];
    const jobs = hr?.postedJobs || [];

    const formatCategory = (cat) => {
      if (!cat) return "General";
      if (cat.toLowerCase().includes("intern")) return "Internship";
      if (cat.toLowerCase().includes("fresh")) return "Fresher";
      if (cat.toLowerCase().includes("experi")) return "Experienced";
      return cat;
    };

    let jobList = [];
    if (jobs.length > 0) {
      jobList = jobs.map((job, idx) => {
        let apps = 1;
        if (trackerPeriod === "This month") {
          apps = 1;
        } else if (trackerPeriod === "Today") {
          apps = idx === 0 ? 1 : idx === 1 ? 1 : 0;
        } else if (trackerPeriod === "This year") {
          apps = idx === 0 ? 16 : idx === 1 ? 15 : 11;
        } else if (trackerPeriod === "All time") {
          apps = idx === 0 ? 32 : idx === 1 ? 28 : 22;
        }
        return {
          title: job.jobTitle || "Role",
          category: formatCategory(job.category),
          applications: apps,
          amount: apps * 299,
        };
      });
    } else {
      jobList = [
        {
          title: "HR Intern",
          category: "Internship",
          applications: trackerPeriod === "This year" ? 16 : trackerPeriod === "All time" ? 32 : 1,
          amount: (trackerPeriod === "This year" ? 16 : trackerPeriod === "All time" ? 32 : 1) * 299,
        },
        {
          title: "Talent Acquisition Associate",
          category: "Fresher",
          applications: trackerPeriod === "This year" ? 15 : trackerPeriod === "All time" ? 28 : 1,
          amount: (trackerPeriod === "This year" ? 15 : trackerPeriod === "All time" ? 28 : 1) * 299,
        },
        {
          title: "Senior HR Business Partner",
          category: "Experienced",
          applications: trackerPeriod === "This year" ? 11 : trackerPeriod === "All time" ? 22 : 1,
          amount: (trackerPeriod === "This year" ? 11 : trackerPeriod === "All time" ? 22 : 1) * 299,
        },
      ];
    }

    const totalApps = jobList.reduce((sum, j) => sum + j.applications, 0);
    const totalAmt = totalApps * 299;
    let completed = Math.round(totalApps * 0.67);
    if (trackerPeriod === "This month" && totalApps === 3) completed = 2;

    return {
      paidApplications: totalApps,
      paymentAmount: totalAmt,
      interviewCompleted: completed,
      jobs: jobList,
    };
  }, [hrAccounts, trackerHr, trackerPeriod]);

  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs">
        <div>
          <h3 className="text-sm sm:text-base font-semibold text-slate-800 tracking-tight">
            Individual HR Tracker
          </h3>
          <p className="text-xs text-slate-400 font-normal mt-0.5">
            Track an HR's applications and payment amount by period.
          </p>

          {/* Dropdown Filters: HR Selector + Period Selector */}
          <div className="flex items-center gap-2 mt-3.5">
            {/* HR Selector */}
            <div className="relative">
              <select
                value={trackerHr}
                onChange={(e) => setTrackerHr(e.target.value)}
                className="appearance-none h-8 pl-3 pr-7 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] cursor-pointer outline-none shadow-2xs"
              >
                {hrAccounts.map((h) => (
                  <option key={h.id || h.name} value={h.name}>
                    {h.name}
                  </option>
                ))}
              </select>
              <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Period Selector */}
            <div className="relative">
              <select
                value={trackerPeriod}
                onChange={(e) => setTrackerPeriod(e.target.value)}
                className="appearance-none h-8 pl-3 pr-7 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 hover:border-slate-300 focus:border-[#005DF6] cursor-pointer outline-none shadow-2xs"
              >
                {["Today", "This month", "This year", "All time"].map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 3 Metrics Rows */}
          <div className="mt-5 divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-slate-600 font-normal">Paid applications</span>
              <span className="font-semibold text-slate-800 text-sm">
                {trackerMetrics.paidApplications}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-slate-600 font-normal">Payment amount</span>
              <span className="font-semibold text-slate-800 text-sm">
                ₹{trackerMetrics.paymentAmount.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-slate-600 font-normal">Interview completed</span>
              <span className="font-semibold text-slate-800 text-sm">
                {trackerMetrics.interviewCompleted}
              </span>
            </div>
          </div>

          {/* Mini Jobs Table */}
          <div className="mt-4 border-t border-slate-100 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs min-w-[340px]">
              <thead>
                <tr className="bg-slate-50/60 border-b border-slate-100 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                  <th className="py-2 px-2.5 font-medium">JOB / ROLE</th>
                  <th className="py-2 px-2.5 font-medium">CATEGORY</th>
                  <th className="py-2 px-2.5 font-medium">APPLICATIONS</th>
                  <th className="py-2 px-2.5 font-medium text-right">AMOUNT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {trackerMetrics.jobs.map((job, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-2.5 px-2.5 font-normal text-slate-700 whitespace-nowrap">
                      {job.title}
                    </td>
                    <td className="py-2.5 px-2.5 font-normal text-slate-500 whitespace-nowrap">
                      {job.category}
                    </td>
                    <td className="py-2.5 px-2.5 font-normal text-slate-700 whitespace-nowrap">
                      {job.applications}
                    </td>
                    <td className="py-2.5 px-2.5 font-normal text-slate-700 text-right whitespace-nowrap">
                      ₹{job.amount.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
});

export default IndividualHrTracker;
