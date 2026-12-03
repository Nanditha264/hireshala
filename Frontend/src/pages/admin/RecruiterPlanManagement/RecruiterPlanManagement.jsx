import { memo, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import {
  getAdminRecruiterPlans,
  getAdminRecruiterPlanById,
  updateAdminRecruiterPlan,
} from "../../../services/admin/admin-recruiter-plans";
import PlanKpiStrip from "./components/PlanKpiStrip";
import RecruiterPlansTable from "./components/RecruiterPlansTable";
import ManageRecruiterPlanView from "./components/ManageRecruiterPlanView";
import LoadErrorBanner from "../../../components/admin/common/LoadErrorBanner";

const RecruiterPlanManagement = () => {
  const [recruiters, setRecruiters] = useState([]);
  const [kpis, setKpis] = useState({
    totalRecruiters: 0,
    defaultPlans: 0,
    activeCustomPlans: 0,
    expiredCustomPlans: 0,
    purchasedPaidServices: 0,
  });
  const [defaults, setDefaults] = useState({
    freeLimitPerMonth: 5,
    applicationLimitPerJob: 50,
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalAll: 0,
    totalPages: 1,
  });

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [selectedRecruiter, setSelectedRecruiter] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [saving, setSaving] = useState(false);

  // Debounce search input
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [search]);

  const fetchPlans = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    const res = await getAdminRecruiterPlans({
      search: debouncedSearch,
      filter: activeFilter,
      page,
      limit: rowsPerPage,
    });

    if (!res?.success) {
      setLoadError(res?.message || "Failed to load recruiter plans.");
      setLoading(false);
      return;
    }

    const data = res.data?.data || res.data || {};
    setRecruiters(data.items || []);
    if (data.kpis) setKpis(data.kpis);
    if (data.defaults) setDefaults(data.defaults);
    if (data.pagination) setPagination(data.pagination);
    setLoading(false);
  }, [debouncedSearch, activeFilter, page, rowsPerPage]);

  useEffect(() => {
    void fetchPlans();
  }, [fetchPlans]);

  const handleSelectFilter = useCallback((filterKey) => {
    setActiveFilter(filterKey);
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearch("");
    setDebouncedSearch("");
    setActiveFilter("All");
    setPage(1);
  }, []);

  const handleOpenManage = useCallback(async (recruiterId) => {
    setLoadingDetail(true);
    const res = await getAdminRecruiterPlanById(recruiterId);
    setLoadingDetail(false);

    const detail = res.data?.data || res.data;
    if (!res?.success || !detail) {
      toast.error(res?.message || "Failed to load recruiter plan details.");
      return;
    }

    setSelectedRecruiter(detail);
  }, []);

  const handleBackToList = useCallback(() => {
    setSelectedRecruiter(null);
  }, []);

  const handleSavePlan = useCallback(
    async (recruiterId, payload) => {
      setSaving(true);
      const res = await updateAdminRecruiterPlan(recruiterId, payload);
      setSaving(false);

      if (!res?.success) {
        toast.error(res?.message || "Failed to update recruiter plan.");
        return;
      }

      toast.success(
        res.data?.message ||
          res.message ||
          "Recruiter plan configuration updated successfully."
      );
      setSelectedRecruiter(null);
      await fetchPlans();
    },
    [fetchPlans]
  );

  const renderMainContent = () => {
    if (loadingDetail) {
      return (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-xs text-slate-500">
          Loading recruiter plan configuration...
        </div>
      );
    }

    if (selectedRecruiter) {
      return (
        <ManageRecruiterPlanView
          recruiter={selectedRecruiter}
          defaults={defaults}
          saving={saving}
          onBack={handleBackToList}
          onSave={handleSavePlan}
        />
      );
    }

    return (
      <>
        <PlanKpiStrip
          kpis={kpis}
          defaults={defaults}
          activeFilter={activeFilter}
          onSelectFilter={handleSelectFilter}
        />
        <RecruiterPlansTable
          recruiters={recruiters}
          loading={loading}
          activeFilter={activeFilter}
          pagination={pagination}
          rowsPerPage={rowsPerPage}
          onPageChange={setPage}
          onRowsPerPageChange={(nextSize) => {
            setRowsPerPage(nextSize);
            setPage(1);
          }}
          onManageRecruiter={handleOpenManage}
        />
      </>
    );
  };

  return (
    <div className="space-y-4 pb-12 font-['Inter',sans-serif]">
      {/* Page Header & Search / Filter Controls */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 sm:px-5 py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3 shadow-2xs">
        <div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            <span>Recruiter Management</span>
            <span>/</span>
            <span className="text-[#0B2E7A]">Recruiter Plan Management</span>
            {selectedRecruiter && (
              <span className="text-slate-500">/ View &amp; Manage Plan</span>
            )}
          </div>
          <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900">
            Recruiter Plan Management
          </h1>
        </div>

        {!selectedRecruiter && (
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID, name, company, email..."
              className="w-full sm:w-56 px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:bg-white focus:border-[#0B2E7A] focus:ring-2 focus:ring-[#0B2E7A]/15 transition"
            />

            <select
              aria-label="Filter recruiters by plan"
              value={activeFilter}
              onChange={(e) => handleSelectFilter(e.target.value)}
              className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-none focus:bg-white focus:border-[#0B2E7A] cursor-pointer"
            >
              <option value="All">All Recruiters</option>
              <option value="Default">Default Plan</option>
              <option value="ActiveCustom">Active Custom</option>
              <option value="ExpiredCustom">Expired Custom</option>
              <option value="Disabled">Disabled</option>
              <option value="PaidServices">Purchased Paid Services</option>
            </select>

            {(activeFilter !== "All" || search.trim() !== "") && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-2.5 py-1.5 rounded-lg bg-slate-200/80 hover:bg-slate-300 text-slate-800 text-[11px] font-bold transition cursor-pointer"
              >
                Clear Filter
              </button>
            )}
          </div>
        )}
      </div>

      {loadError && !selectedRecruiter && (
        <LoadErrorBanner message={loadError} onRetry={fetchPlans} />
      )}

      {renderMainContent()}
    </div>
  );
};

export default memo(RecruiterPlanManagement);
