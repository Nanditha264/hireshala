import React, { useState, useMemo } from "react";
import {
  ShieldCheck,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Eye,
  Sliders,
  FileCheck,
  Building2,
  Briefcase,
  ChevronRight,
  ExternalLink,
  Check,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

const MOCK_PRE_JOB_DATA = [
  {
    id: "PJC-101",
    jobTitle: "Senior React Developer",
    company: "Google Partner / Acme Tech",
    recruiterName: "Rajesh Kumar",
    recruiterId: "HSR-001",
    type: "Full Time Job",
    submittedDate: "Nov 06, 2026",
    screeningCriteria: "Assessment + Skill Verification",
    status: "Pending Review",
    minCgpa: "7.0",
    workMode: "Remote",
    salaryRange: "₹12 - ₹18 LPA",
  },
  {
    id: "PJC-102",
    jobTitle: "Frontend UI/UX Intern",
    company: "Zomato Partner / Foodies",
    recruiterName: "Pooja Hegde",
    recruiterId: "HSR-004",
    type: "Internship",
    submittedDate: "Nov 05, 2026",
    screeningCriteria: "Portfolio Review + Interview",
    status: "Approved",
    minCgpa: "6.5",
    workMode: "Hybrid",
    salaryRange: "₹25,000 / month",
  },
  {
    id: "PJC-103",
    jobTitle: "Backend Node.js Engineer",
    company: "Fintech Horizon Labs",
    recruiterName: "Anil Sahu",
    recruiterId: "HSR-007",
    type: "Full Time Job",
    submittedDate: "Nov 05, 2026",
    screeningCriteria: "Coding Test + Security Check",
    status: "Needs Revision",
    minCgpa: "7.5",
    workMode: "On-site",
    salaryRange: "₹15 - ₹22 LPA",
  },
  {
    id: "PJC-104",
    jobTitle: "Data Analyst Associate",
    company: "DataVerve Analytics",
    recruiterName: "Meera Nair",
    recruiterId: "HSR-002",
    type: "Full Time Job",
    submittedDate: "Nov 04, 2026",
    screeningCriteria: "SQL Assessment",
    status: "Approved",
    minCgpa: "7.0",
    workMode: "Remote",
    salaryRange: "₹8 - ₹12 LPA",
  },
  {
    id: "PJC-105",
    jobTitle: "Marketing & Growth Intern",
    company: "NextGen Media",
    recruiterName: "Karan Mehta",
    recruiterId: "HSR-009",
    type: "Internship",
    submittedDate: "Nov 04, 2026",
    screeningCriteria: "Case Study Round",
    status: "Pending Review",
    minCgpa: "6.0",
    workMode: "Remote",
    salaryRange: "₹18,000 / month",
  },
];

export default function PreJobControl() {
  const [data, setData] = useState(MOCK_PRE_JOB_DATA);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);

  const stats = useMemo(() => {
    const total = data.length;
    const pending = data.filter((d) => d.status === "Pending Review").length;
    const approved = data.filter((d) => d.status === "Approved").length;
    const revision = data.filter((d) => d.status === "Needs Revision").length;
    return { total, pending, approved, revision };
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchSearch =
        item.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.recruiterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus = statusFilter === "All" || item.status === statusFilter;
      const matchType = typeFilter === "All" || item.type === typeFilter;

      return matchSearch && matchStatus && matchType;
    });
  }, [data, searchQuery, statusFilter, typeFilter]);

  const handleStatusChange = (id, newStatus) => {
    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    toast.success(`Pre-Job rule for ${id} updated to ${newStatus}`);
    if (selectedJob?.id === id) {
      setSelectedJob((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Approved":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 size={13} />
            <span>Approved</span>
          </span>
        );
      case "Needs Revision":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle size={13} />
            <span>Needs Revision</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Clock size={13} />
            <span>Pending Review</span>
          </span>
        );
    }
  };

  return (
    <div className="w-full space-y-6 font-['Inter',sans-serif] text-slate-800 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Pre-Job Control
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-[#005DF6] border border-blue-200/80">
              Admin Gateway
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review and configure candidate pre-screening rules, assessment gates, and eligibility verifications before job postings go public.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Total Gateway Items
          </span>
          <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-blue-100 shadow-2xs">
          <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider">
            Pending Review
          </span>
          <p className="text-2xl font-bold text-blue-600 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-emerald-100 shadow-2xs">
          <span className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">
            Approved &amp; Live
          </span>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{stats.approved}</p>
        </div>
        <div className="bg-white p-4 rounded-xl border border-amber-100 shadow-2xs">
          <span className="text-[11px] font-bold text-amber-600 uppercase tracking-wider">
            Revisions Required
          </span>
          <p className="text-2xl font-bold text-amber-600 mt-1">{stats.revision}</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-2xs">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by job, company, ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto overflow-x-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-medium focus:outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Approved">Approved</option>
            <option value="Needs Revision">Needs Revision</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="text-xs bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-medium focus:outline-none cursor-pointer"
          >
            <option value="All">All Types</option>
            <option value="Full Time Job">Full Time Job</option>
            <option value="Internship">Internship</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/80 text-[10.5px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider select-none">
                <th className="px-4 py-3 whitespace-nowrap">Control ID</th>
                <th className="px-4 py-3 whitespace-nowrap">Job &amp; Company</th>
                <th className="px-4 py-3 whitespace-nowrap">Type</th>
                <th className="px-4 py-3 whitespace-nowrap">Pre-Screening Criteria</th>
                <th className="px-4 py-3 whitespace-nowrap">Min CGPA</th>
                <th className="px-4 py-3 whitespace-nowrap">Status</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors text-xs sm:text-[13px] text-slate-700">
                  <td className="px-4 py-3 font-mono font-bold text-blue-600">{item.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-slate-900">{item.jobTitle}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.company} · Recruiter: {item.recruiterName}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium text-[11px]">
                      {item.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-600">{item.screeningCriteria}</td>
                  <td className="px-4 py-3 font-semibold text-slate-800">{item.minCgpa}</td>
                  <td className="px-4 py-3">{getStatusBadge(item.status)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => setSelectedJob(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                        title="View Pre-Job Details"
                      >
                        <Eye size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(item.id, "Approved")}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors cursor-pointer"
                        title="Approve for Publishing"
                      >
                        <Check size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(item.id, "Needs Revision")}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
                        title="Flag for Revision"
                      >
                        <AlertTriangle size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#005DF6] flex items-center justify-center font-bold">
                  <FileCheck size={18} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{selectedJob.jobTitle}</h3>
                  <p className="text-xs text-slate-500">{selectedJob.company}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedJob(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-400 uppercase text-[10px] font-bold">Control ID</span>
                <p className="font-mono font-bold text-blue-600 mt-0.5">{selectedJob.id}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-400 uppercase text-[10px] font-bold">Status</span>
                <div className="mt-0.5">{getStatusBadge(selectedJob.status)}</div>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-400 uppercase text-[10px] font-bold">Work Mode</span>
                <p className="font-semibold text-slate-800 mt-0.5">{selectedJob.workMode}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-400 uppercase text-[10px] font-bold">Compensation</span>
                <p className="font-semibold text-slate-800 mt-0.5">{selectedJob.salaryRange}</p>
              </div>
              <div className="col-span-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                <span className="text-slate-400 uppercase text-[10px] font-bold">Pre-Screening Rules</span>
                <p className="font-medium text-slate-700 mt-0.5">{selectedJob.screeningCriteria}</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => handleStatusChange(selectedJob.id, "Needs Revision")}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                Request Revision
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange(selectedJob.id, "Approved")}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Approve &amp; Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

