import { useState, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { Download } from "lucide-react";
import { exportToCsv } from "../../../components/admin/common";
import OpportunityTabs from "./components/OpportunityTabs";
import OpportunityKpiCards from "./components/OpportunityKpiCards";
import OpportunityFilters from "./components/OpportunityFilters";
import OpportunityTable from "./components/OpportunityTable";
import OpportunityDetailModal from "./components/OpportunityDetailModal";
import { getPremiumOpportunities } from "../../../services/admin/premium-opportunities";

export default function PremiumOpportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [dynamicStats, setDynamicStats] = useState({
    totalOpportunities: 0,
    thisMonth: 0,
    thisYear: 0,
    active: 0,
    inactive: 0,
    totalApplications: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  // Tab, filter, and pagination state
import { getPremiumOpportunities } from "../../../services/admin/premiumOpportunitiesService";

const EMPTY_STATS = {
  totalOpportunities: 0,
  thisMonth: 0,
  thisYear: 0,
  active: 0,
  inactive: 0,
  totalApplications: 0,
};

const EXPORT_HEADERS = [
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

export default function PremiumOpportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [stats, setStats] = useState(EMPTY_STATS);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchOpportunities = useCallback(async () => {
    setIsLoading(true);
    const response = await getPremiumOpportunities({
      page: currentPage,
      limit: rowsPerPage,
      search: search.trim(),
      type: typeFilter !== "All" ? typeFilter : activeTab,
      status: statusFilter,
    });

    if (!response.success) {
      toast.error(response.message || "Failed to fetch premium opportunities");
      setOpportunities([]);
      setIsLoading(false);
      return;
    }

    const payload = response.data?.data || response.data || {};
    setOpportunities(payload.opportunities || []);
    setDynamicStats(payload.stats || {
      totalOpportunities: 0,
      thisMonth: 0,
      thisYear: 0,
      active: 0,
      inactive: 0,
      totalApplications: 0,
    });
    setTotalCount(payload.pagination?.total || 0);
    setTotalPages(payload.pagination?.totalPages || 1);
    setIsLoading(false);
  }, [activeTab, currentPage, rowsPerPage, search, statusFilter, typeFilter]);

  useEffect(() => {
    void fetchOpportunities();
  }, [fetchOpportunities]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, typeFilter, statusFilter, search]);

  const paginatedOpportunities = opportunities;
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let isActive = true;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getPremiumOpportunities({
          search: debouncedSearch,
          type: typeFilter !== "All" ? typeFilter : activeTab,
          status: statusFilter,
          page: currentPage,
          limit: rowsPerPage,
        });
        if (!isActive) return;
        if (!result?.success) {
          setError(result?.message || "Could not load premium opportunities.");
          return;
        }
        const data = result.data?.data || result.data || {};
        setOpportunities(Array.isArray(data.opportunities) ? data.opportunities : []);
        setStats(data.stats || EMPTY_STATS);
        setPagination(data.pagination || { page: 1, limit: rowsPerPage, total: 0, totalPages: 1 });
      } catch (err) {
        if (isActive) setError(err?.message || "Could not load premium opportunities.");
      } finally {
        if (isActive) setLoading(false);
      }
    };
    void load();
    return () => { isActive = false; };
  }, [activeTab, debouncedSearch, statusFilter, typeFilter, currentPage, rowsPerPage]);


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

    const rows = paginatedOpportunities.map((op, idx) => [
    const rows = opportunities.map((op, idx) => [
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
    exportToCsv("premium_opportunities_report", EXPORT_HEADERS, rows);
    toast.success("Premium opportunities report exported successfully");

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const handleRowsPerPageChange = useCallback((newSize) => {
    setRowsPerPage(newSize);
    setCurrentPage(1);
  }, []);
  }, [opportunities]);

  const handlePageChange = useCallback((newPage) => setCurrentPage(newPage), []);
  const handleRowsPerPageChange = useCallback((newSize) => { setRowsPerPage(newSize); setCurrentPage(1); }, []);
  const handleSelectOpportunity = useCallback((opportunity) => {
    setSelectedOpportunity(opportunity);
    setIsModalOpen(true);
  }, []);
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedOpportunity(null);
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-90 items-center justify-center text-sm text-slate-500">
        Loading premium opportunities...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto min-h-screen bg-[#F8FAFC] font-inter">
      {/* 2. Top Navigation Tabs: All Opportunities | Jobs | Internships */}
      <OpportunityTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* 3. 6 Stat KPI Cards */}
      <OpportunityKpiCards stats={dynamicStats} />

      {/* 4. Opportunity Listing Container with Table Controls & Export Button */}
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto min-h-screen bg-[#F8FAFC] font-['Inter',sans-serif]">
      <OpportunityTabs activeTab={activeTab} onTabChange={(value) => {
        setActiveTab(value);
        setCurrentPage(1);
      }} />
      <OpportunityKpiCards stats={stats} loading={loading} />

      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pb-3 border-b border-[#F1F5F9]">
          <h2 className="text-sm font-bold text-[#0F172A] whitespace-nowrap">
            Opportunity Listing{" "}
            <span className="font-normal text-xs text-[#64748B]">
              ({pagination.total} records shown)
            </span>
          </h2>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <OpportunityFilters
              search={search}
              setSearch={setSearch}
              statusFilter={statusFilter}
              setStatusFilter={(value) => { setStatusFilter(value); setCurrentPage(1); }}
              typeFilter={typeFilter}
              setTypeFilter={(value) => { setTypeFilter(value); setCurrentPage(1); }}
              statusOptions={["Active", "Inactive"]}
              typeOptions={["Job", "Internship"]}
            />
            <button
              type="button"
              onClick={handleExportReport}
              disabled={loading || opportunities.length === 0}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:bg-slate-50 text-xs font-semibold text-[#334155] shadow-2xs transition active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.2] text-[#64748B]" />
              <span>Export Report</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
            {error}
          </div>
        )}

        <OpportunityTable
          opportunities={paginatedOpportunities}
          totalItems={totalCount}
          totalPages={totalPages}
          opportunities={opportunities}
          loading={loading}
          totalItems={pagination.total}
          totalPages={pagination.totalPages}
          currentPage={currentPage}
          rowsPerPage={rowsPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
          onSelectOpportunity={handleSelectOpportunity}
        />
      </div>

      <OpportunityDetailModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        opportunity={selectedOpportunity}
      />
    </div>
  );
}
