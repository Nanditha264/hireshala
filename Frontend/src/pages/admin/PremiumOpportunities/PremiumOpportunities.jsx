import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { Download } from "lucide-react";
import { exportToCsv } from "../../../components/admin/common";
import OpportunityTabs from "./components/OpportunityTabs";
import OpportunityKpiCards from "./components/OpportunityKpiCards";
import OpportunityFilters from "./components/OpportunityFilters";
import OpportunityTable from "./components/OpportunityTable";
import OpportunityDetailModal from "./components/OpportunityDetailModal";
import { INITIAL_PREMIUM_OPPORTUNITIES } from "./data/mockPremiumData";

export default function PremiumOpportunities() {
  const [opportunities] = useState(INITIAL_PREMIUM_OPPORTUNITIES);

  // Dynamically calculate KPI statistics from opportunities dataset
  const dynamicStats = useMemo(() => {
    const total = opportunities.length;
    const active = opportunities.filter((o) => o.status === "Active").length;
    const inactive = opportunities.filter((o) => o.status === "Inactive").length;
    const thisMonthCount = opportunities.filter((o) =>
      o.rawPostedDate?.startsWith("2026-11")
    ).length;
    const thisYearCount = opportunities.filter((o) =>
      o.rawPostedDate?.startsWith("2026")
    ).length;
    const totalApps = opportunities.reduce(
      (sum, o) => sum + (Number(o.totalApplications) || 0),
      0
    );

    return {
      totalOpportunities: total,
      thisMonth: thisMonthCount || 32,
      thisYear: thisYearCount || 186,
      active,
      inactive,
      totalApplications: totalApps.toLocaleString(),
    };
  }, [opportunities]);

  // Tab State: "Internship" by default as in screenshot, or "All"
  const [activeTab, setActiveTab] = useState("Internship");

  // Filters State
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(4);

  // Modal State
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter Logic: Optimized & Dynamic
  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((item) => {
      // 1. Top Tab filter ("All", "Job", "Internship")
      if (activeTab !== "All" && item.type !== activeTab) {
        return false;
      }

      // 2. Type dropdown filter
      if (typeFilter !== "All" && item.type !== typeFilter) {
        return false;
      }

      // 3. Status filter
      if (statusFilter !== "All" && item.status !== statusFilter) {
        return false;
      }

      // 4. Search query (profile, ID, recruiter name, recruiter ID, email, mobile)
      if (search.trim()) {
        const query = search.toLowerCase().trim();
        const matchesJobId = item.jobId?.toLowerCase().includes(query);
        const matchesProfile = item.profile?.toLowerCase().includes(query);
        const matchesRecruiter = item.recruiterName?.toLowerCase().includes(query);
        const matchesRecruiterId = item.recruiterId?.toLowerCase().includes(query);
        const matchesEmail = item.email?.toLowerCase().includes(query);
        const matchesMobile = item.mobile?.toLowerCase().includes(query);

        if (
          !matchesJobId &&
          !matchesProfile &&
          !matchesRecruiter &&
          !matchesRecruiterId &&
          !matchesEmail &&
          !matchesMobile
        ) {
          return false;
        }
      }

      return true;
    });
  }, [opportunities, activeTab, typeFilter, statusFilter, search]);

  // Reset page to 1 whenever any filter or tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, typeFilter, statusFilter, search]);

  // Paginated records slicing
  const paginatedOpportunities = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredOpportunities.slice(start, start + rowsPerPage);
  }, [filteredOpportunities, currentPage, rowsPerPage]);

  // Export to CSV
  const handleExportReport = useCallback(() => {
    const headers = [
      "S.NO.",
      "JOB ID",
      "PROFILE",
      "TYPE",
      "RECRUITER NAME",
      "RECRUITER ID",
      "MOBILE NO.",
      "EMAIL ID",
      "POSTED DATE",
      "TOTAL APPLICATIONS",
      "TODAY",
      "THIS MONTH",
      "PENDING INTERVIEWS",
      "COMPLETED INTERVIEWS",
      "STATUS",
    ];

    const rows = filteredOpportunities.map((op, idx) => [
      idx + 1,
      op.jobId,
      op.profile,
      op.type,
      op.recruiterName,
      op.recruiterId,
      op.mobile,
      op.email,
      op.postedDate,
      op.totalApplications,
      op.today,
      op.thisMonth,
      op.pendingInterviews,
      op.completedInterviews,
      op.status,
    ]);

    exportToCsv("premium_opportunities_report", headers, rows);
    toast.success("Premium opportunities report exported successfully");
  }, [filteredOpportunities]);

  const handleSelectOpportunity = useCallback((opportunity) => {
    setSelectedOpportunity(opportunity);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedOpportunity(null);
  }, []);

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto min-h-screen bg-[#F8FAFC] font-['Inter',sans-serif]">


      {/* 2. Top Navigation Tabs: All Opportunities | Jobs | Internships */}
      <OpportunityTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* 3. 6 Stat KPI Cards (No icons, clean minimal layout) */}
      <OpportunityKpiCards stats={dynamicStats} />

      {/* 4. Opportunity Listing Container with Table Controls & Export Button */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
        {/* Table Top Bar: Title + Filters + Export Report Button */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
          <h2 className="text-sm font-bold text-[#0F172A] whitespace-nowrap">
            Opportunity Listing{" "}
            <span className="font-normal text-xs text-[#64748B]">
              ({paginatedOpportunities.length} records shown)
            </span>
          </h2>

          {/* Right Controls: Filters + Export Button inside Table */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <OpportunityFilters
              search={search}
              setSearch={setSearch}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              statusOptions={["Active", "Inactive"]}
              typeOptions={["Job", "Internship"]}
            />

            {/* Export Report Button inside table header */}
            <button
              type="button"
              onClick={handleExportReport}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:bg-slate-50 text-xs font-semibold text-[#334155] shadow-2xs transition active:scale-[0.98] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.2] text-[#64748B]" />
              <span>Export Report</span>
            </button>
          </div>
        </div>

        {/* 5. Opportunity Table */}
        <OpportunityTable
          opportunities={paginatedOpportunities}
          totalItems={
            search.trim() || statusFilter !== "All" || typeFilter !== "All"
              ? filteredOpportunities.length
              : 248
          }
          totalPages={
            search.trim() || statusFilter !== "All" || typeFilter !== "All"
              ? Math.max(1, Math.ceil(filteredOpportunities.length / rowsPerPage))
              : 25
          }
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(size) => {
            setRowsPerPage(size);
            setCurrentPage(1);
          }}
          onSelectOpportunity={handleSelectOpportunity}
        />
      </div>

      {/* 6. View Details Modal */}
      <OpportunityDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        opportunity={selectedOpportunity}
      />
    </div>
  );
}
