import React, { memo, useState, useMemo, useRef, useEffect } from "react";
import { ChevronsUpDown, User, Calendar, Check, Search, X } from "lucide-react";

const IndividualHrTracker = memo(function IndividualHrTracker({
  hrAccounts = [],
}) {
  const [trackerHr, setTrackerHr] = useState("Ananya Mehta");
  const [trackerPeriod, setTrackerPeriod] = useState("Today");

  // Dropdown open states
  const [isHrOpen, setIsHrOpen] = useState(false);
  const [isPeriodOpen, setIsPeriodOpen] = useState(false);
  const [hrSearchQuery, setHrSearchQuery] = useState("");

  const hrDropdownRef = useRef(null);
  const periodDropdownRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (hrDropdownRef.current && !hrDropdownRef.current.contains(event.target)) {
        setIsHrOpen(false);
        setHrSearchQuery("");
      }
      if (periodDropdownRef.current && !periodDropdownRef.current.contains(event.target)) {
        setIsPeriodOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered HR Accounts for dropdown search
  const filteredHrAccounts = useMemo(() => {
    if (!hrSearchQuery.trim()) return hrAccounts;
    const q = hrSearchQuery.toLowerCase().trim();
    return hrAccounts.filter(
      (h) =>
        h.name?.toLowerCase().includes(q) ||
        h.hrId?.toLowerCase().includes(q) ||
        h.email?.toLowerCase().includes(q)
    );
  }, [hrAccounts, hrSearchQuery]);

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
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs font-['Inter',sans-serif]">
        <div>
          <h3 className="text-sm sm:text-base font-medium text-slate-800 tracking-tight">
            Individual HR Tracker
          </h3>
          <p className="text-xs text-slate-400 font-normal mt-0.5">
            Track an HR's applications and payment amount by period.
          </p>

          {/* Premium Selector UI: HR Selector + Period Selector */}
          <div className="flex items-center gap-2.5 mt-3.5 flex-wrap">
            {/* HR Selector */}
            <div className="relative" ref={hrDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setIsHrOpen((prev) => !prev);
                  setIsPeriodOpen(false);
                }}
                className={`inline-flex items-center gap-2 h-8.5 px-3 rounded-lg text-xs font-normal transition-all cursor-pointer shadow-2xs ${
                  isHrOpen
                    ? "bg-white border border-[#005DF6] ring-1 ring-[#005DF6]/20 text-slate-800"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/70"
                }`}
              >
                <div className="w-4.5 h-4.5 rounded-full bg-blue-50 text-[#005DF6] flex items-center justify-center shrink-0">
                  <User className="w-3 h-3" />
                </div>
                <span className="font-normal text-slate-700">{trackerHr}</span>
                <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-0.5" />
              </button>

              {/* HR Options Menu with Search */}
              {isHrOpen && (
                <div className="absolute left-0 top-full mt-1.5 w-60 bg-white border border-slate-200/90 rounded-xl shadow-lg py-1.5 z-40 flex flex-col font-['Inter',sans-serif]">
                  {/* Dropdown Header */}
                  <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-400 border-b border-slate-100 flex items-center justify-between">
                    <span>Select HR Account</span>
                    {filteredHrAccounts.length > 0 && (
                      <span className="text-[10px] text-slate-400 font-normal">
                        {filteredHrAccounts.length}
                      </span>
                    )}
                  </div>

                  {/* Search Input Box */}
                  <div className="p-2 border-b border-slate-100">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="text"
                        value={hrSearchQuery}
                        onChange={(e) => setHrSearchQuery(e.target.value)}
                        placeholder="Search HR account..."
                        className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 border border-slate-200/80 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/20 transition-all font-normal"
                        autoFocus
                        onClick={(e) => e.stopPropagation()}
                      />
                      {hrSearchQuery && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setHrSearchQuery("");
                          }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Scrollable HR List */}
                  <div className="max-h-56 overflow-y-auto">
                    {filteredHrAccounts.length === 0 ? (
                      <div className="px-3 py-4 text-center text-xs text-slate-400">
                        No matching HR accounts
                      </div>
                    ) : (
                      filteredHrAccounts.map((h) => {
                        const isSelected = h.name === trackerHr;
                        return (
                          <button
                            key={h.id || h.name}
                            type="button"
                            onClick={() => {
                              setTrackerHr(h.name);
                              setIsHrOpen(false);
                              setHrSearchQuery("");
                            }}
                            className={`w-full px-3 py-2 text-left text-xs font-normal flex items-center justify-between transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-blue-50/70 text-[#005DF6] font-medium"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                  h.status === "Active" ? "bg-emerald-500" : "bg-slate-300"
                                }`}
                              />
                              <span className="truncate">{h.name}</span>
                            </div>
                            {isSelected && (
                              <Check className="w-3.5 h-3.5 text-[#005DF6] shrink-0 ml-2" />
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Period Selector */}
            <div className="relative" ref={periodDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setIsPeriodOpen((prev) => !prev);
                  setIsHrOpen(false);
                }}
                className={`inline-flex items-center gap-2 h-8.5 px-3 rounded-lg text-xs font-normal transition-all cursor-pointer shadow-2xs ${
                  isPeriodOpen
                    ? "bg-white border border-[#005DF6] ring-1 ring-[#005DF6]/20 text-slate-800"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/70"
                }`}
              >
                <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="font-normal text-slate-700">{trackerPeriod}</span>
                <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-0.5" />
              </button>

              {/* Period Options Menu */}
              {isPeriodOpen && (
                <div className="absolute left-0 sm:left-auto sm:right-0 top-full mt-1.5 w-44 bg-white border border-slate-200/90 rounded-xl shadow-lg py-1.5 z-40">
                  <div className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    Select Period
                  </div>
                  {["Today", "This month", "This year", "All time"].map((p) => {
                    const isSelected = p === trackerPeriod;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => {
                          setTrackerPeriod(p);
                          setIsPeriodOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-xs font-normal flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-blue-50/70 text-[#005DF6] font-medium"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <span>{p}</span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#005DF6] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 3 Metrics Rows */}
          <div className="mt-5 divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-slate-600 font-normal">Paid applications</span>
              <span className="font-medium text-slate-800 text-sm">
                {trackerMetrics.paidApplications}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-slate-600 font-normal">Payment amount</span>
              <span className="font-medium text-slate-800 text-sm">
                ₹{trackerMetrics.paymentAmount.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-slate-600 font-normal">Interview completed</span>
              <span className="font-medium text-slate-800 text-sm">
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
