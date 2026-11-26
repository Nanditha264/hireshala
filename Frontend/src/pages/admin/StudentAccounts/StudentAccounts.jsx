import { useState, useEffect, useCallback } from "react";
import { Users, BarChart3 } from "lucide-react";
import UserManagementStats from "./components/UserManagementStats";
import UserManagementFilters from "./components/UserManagementFilters";
import UserManagementTable from "./components/UserManagementTable";
import StudentAccountsAnalytics from "./components/StudentAccountsAnalytics";
import AddUserModal from "./components/AddUserModal";
import DeleteUserModal from "./components/DeleteUserModal";
import BlockUserModal from "./components/BlockUserModal";
import {
  getCandidateAccountStats,
  getCandidatesList,
  exportCandidatesData,
  toggleStudentStatus as apiToggleStudentStatus,
  deleteStudent as apiDeleteStudent,
  createStudent as apiCreateStudent,
} from "../../../services/admin/candidate-management";
import toast from "react-hot-toast";

const INITIAL_FILTERS = {
  gender: "",
  passingYear: "",
  currentState: "",
  birthplaceState: "",
  collegeState: "",
  tenthPercentage: "",
  twelfthPercentage: "",
  degree: "",
  internshipExp: "",
  fullTimeExp: "",
  totalExp: "",
  opportunities: "",
  openToWork: "",
  status: "",
};

const INITIAL_STATS = {
  totalAccountsCreated: 0,
  accountsCreatedToday: 0,
  accountsCreatedThisMonth: 0,
  accountsCreatedThisYear: 0,
  incompleteProfile: 0,
  completedProfile: 0,
};


const resolvePeriod = (activeMetricFilter, fromDate, toDate) => {
  if (activeMetricFilter === "today") return "today";
  if (activeMetricFilter === "month") return "this_month";
  if (activeMetricFilter === "year") return "this_year";
  if (fromDate || toDate) return "custom";
  return "all";
};

const resolveProfileStatus = (activeMetricFilter, statusFilter) => {
  if (activeMetricFilter === "completed" || statusFilter === "Complete Profile") {
    return "complete";
  }
  if (activeMetricFilter === "incomplete" || statusFilter === "Incomplete Profile") {
    return "incomplete";
  }
  return undefined;
};

const sanitizeFilterVal = (val, allLabel) => (val && val !== allLabel ? val : undefined);

const buildCandidateQueryParams = ({
  currentPage,
  pageSize,
  debouncedSearch,
  filters,
  activeMetricFilter,
  fromDate,
  toDate,
}) => ({
  page: currentPage,
  limit: pageSize,
  search: debouncedSearch.trim() || undefined,
  gender: sanitizeFilterVal(filters.gender, "All Genders"),
  passingYear: sanitizeFilterVal(filters.passingYear, "All Years"),
  currentState: sanitizeFilterVal(filters.currentState, "All States"),
  birthplaceState: sanitizeFilterVal(filters.birthplaceState, "All States"),
  collegeState: sanitizeFilterVal(filters.collegeState, "All States"),
  tenthPercentage: sanitizeFilterVal(filters.tenthPercentage, "All Ranges"),
  twelfthPercentage: sanitizeFilterVal(filters.twelfthPercentage, "All Ranges"),
  degree: sanitizeFilterVal(filters.degree, "All Degrees"),
  internshipExp: sanitizeFilterVal(filters.internshipExp, "All Options"),
  fullTimeExp: sanitizeFilterVal(filters.fullTimeExp, "All Options"),
  totalExp: sanitizeFilterVal(filters.totalExp, "All Ranges"),
  lookingFor: sanitizeFilterVal(filters.opportunities, "All Opportunities"),
  openToWork: sanitizeFilterVal(filters.openToWork, "All Options"),
  period: resolvePeriod(activeMetricFilter, fromDate, toDate),
  startDate: fromDate || undefined,
  endDate: toDate || undefined,
  profileStatus: resolveProfileStatus(activeMetricFilter, filters.status),
});

const extractRawStudents = (res, payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.students)) return payload.students;
  if (Array.isArray(res?.data?.students)) return res.data.students;
  if (Array.isArray(payload?.users)) return payload.users;
  return [];
};

const normalizePercentage = (v) => {
  if (!v || v === "N/A") return "N/A";
  if (v === "Above 60%" || v === "Below 60%") return v;
  const n = Number.parseFloat(String(v).replace("%", ""));
  if (Number.isNaN(n)) return v;
  return n >= 60 ? "Above 60%" : "Below 60%";
};

const resolveCandidateStatus = (s) => {
  if (s.status === "Blocked" || s.isBlocked) return "Blocked";
  if (s.status === "Complete Profile" || s.status === "Completed" || s.profileCompleted === true) {
    return "Complete Profile";
  }
  return "Incomplete Profile";
};

const resolveRoleLookingFor = (s) => {
  const roles = s.preferredRoles || s.whichRoleLookingFor || s.role || s.preferredProfile || s.lookingFor;
  if (Array.isArray(roles)) return roles.join(", ") || "N/A";
  return roles ? String(roles) : "N/A";
};

const resolveOpportunities = (s) => {
  const opp = s.opportunities || s.opportunity || s.preferences?.preferredJobTypes;
  if (Array.isArray(opp)) return opp.join(", ") || "Internship";
  return opp ? String(opp) : "Internship";
};

const normalizeCandidateRecord = (s, idx, currentPage, pageSize) => ({
  id: s._id || s.candidateId || idx + 1,
  _id: s._id || s.candidateId,
  candidateId: s.candidateId || s._id,
  userId: s.userId,
  sNo: (currentPage - 1) * pageSize + idx + 1,
  name: s.name || `${s.firstName || ""} ${s.lastName || ""}`.trim() || "Candidate",
  uniqueId: s.uniqueId || `HRS${String(idx + 1).padStart(5, "0")}`,
  email: s.email || "N/A",
  mobileNo: s.mobileNo || s.contactNumber || "N/A",
  gender: s.gender || "Other",
  passingYear: s.passingYear || "N/A",
  currentState: s.currentState || s.state || "N/A",
  currentCity: s.currentCity || s.city || "N/A",
  birthplaceState: s.birthplaceState || s.birthplace || "N/A",
  collegeState: s.collegeState || s.collegeLocation || "N/A",
  tenthPercentage: normalizePercentage(s.tenthPercentage),
  twelfthPercentage: normalizePercentage(s.twelfthPercentage),
  collegeName: s.collegeName || s.college || "N/A",
  degree: s.degree || s.course || "N/A",
  internshipExp: s.internshipExp || "No",
  fullTimeExp: s.fullTimeExp || "No",
  totalExp: s.totalExp || "0-1 yrs",
  preferredProfile: s.preferredProfile || s.lookingFor || "N/A",
  whichRoleLookingFor: resolveRoleLookingFor(s),
  opportunities: resolveOpportunities(s),
  openToWork: s.openToWork !== undefined ? s.openToWork : true,
  isBlocked: Boolean(s.isBlocked || s.status === "Blocked"),
  status: resolveCandidateStatus(s),
  profileCompleted: Boolean(s.profileCompleted || s.status === "Complete Profile" || s.status === "Completed"),
  profilePercentage: s.profileCompletionPercentage ?? s.profilePercentage ?? (s.profileCompleted === true ? 100 : 45),
  createdAt: s.createdAt ? String(s.createdAt).slice(0, 10) : "",
});

const StudentAccountStatus = () => {
  const [activeTab, setActiveTab] = useState("table"); // 'table' | 'analytics'
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [stats, setStats] = useState(INITIAL_STATS);
  const [activeMetricFilter, setActiveMetricFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const [users, setUsers] = useState([]);

  // Debounce search query to prevent typing race conditions
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 250);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [userToActOn, setUserToActOn] = useState(null);

  // Load account stats from backend in real-time
  const fetchStats = useCallback(async (periodParam) => {
    try {
      const res = await getCandidateAccountStats({
        period: periodParam || (fromDate || toDate ? "custom" : "all"),
        startDate: fromDate || undefined,
        endDate: toDate || undefined,
      });
      if (res?.success && res.data) {
        const statsData = res.data.data || res.data;
        if (statsData) {
          setStats({
            totalAccountsCreated: statsData.totalAccounts ?? 0,
            accountsCreatedToday: statsData.accountsCreatedToday ?? statsData.newCandidates ?? 0,
            accountsCreatedThisMonth: statsData.accountsCreatedThisMonth ?? 0,
            accountsCreatedThisYear: statsData.accountsCreatedThisYear ?? 0,
            incompleteProfile: statsData.incompleteProfile ?? 0,
            completedProfile: statsData.completedProfile ?? statsData.completeProfile ?? 0,
          });
        }
      }
    } catch (err) {
      console.error("Failed to load real-time candidate stats:", err);
    }
  }, [fromDate, toDate]);

  // Fetch candidate accounts from backend with modular query builders
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = buildCandidateQueryParams({
        currentPage,
        pageSize,
        debouncedSearch,
        filters,
        activeMetricFilter,
        fromDate,
        toDate,
      });

      const res = await getCandidatesList(params);
      const payload = res?.data?.data ?? res?.data;
      const rawStudents = extractRawStudents(res, payload);
      const normalized = rawStudents.map((s, idx) =>
        normalizeCandidateRecord(s, idx, currentPage, pageSize)
      );

      setUsers(normalized);
      const total =
        res?.data?.pagination?.total ??
        res?.data?.data?.pagination?.total ??
        payload?.pagination?.total ??
        res?.data?.totalCount ??
        normalized.length;
      setTotalCount(total);
    } catch (err) {
      console.error("Failed to load real-time students list:", err);
      setUsers([]);
      setTotalCount(0);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, pageSize, debouncedSearch, filters, activeMetricFilter, fromDate, toDate]);

  useEffect(() => {
    let active = true;
    void (async () => {
      if (active) await fetchStats();
    })();
    return () => {
      active = false;
    };
  }, [fetchStats]);

  useEffect(() => {
    let active = true;
    void (async () => {
      if (active) await fetchUsers();
    })();
    return () => {
      active = false;
    };
  }, [fetchUsers]);

  // Filter handlers
  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, []);

  const handleFilterChange = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  }, []);

  const handleFromDateChange = useCallback((val) => {
    setFromDate(val);
    setCurrentPage(1);
  }, []);

  const handleToDateChange = useCallback((val) => {
    setToDate(val);
    setCurrentPage(1);
  }, []);

  const handleSelectMetric = useCallback((metricId) => {
    setActiveMetricFilter((prev) => (prev === metricId ? null : metricId));
    setCurrentPage(1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setFilters(INITIAL_FILTERS);
    setActiveMetricFilter(null);
    setCurrentPage(1);
  }, []);

  const handleResetAll = useCallback(() => {
    handleResetFilters();
    setActiveMetricFilter(null);
    setFromDate("");
    setToDate("");
    void fetchStats();
  }, [handleResetFilters, fetchStats]);

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const handlePageSizeChange = useCallback((newSize) => {
    setPageSize(newSize);
    setCurrentPage(1);
  }, []);

  // Export data handler (server export or fallback to live rendered candidates)
  const handleExport = useCallback(
    async (format = "csv") => {
      try {
        const res = await exportCandidatesData({
          format,
          search: debouncedSearch.trim() || undefined,
          ...filters,
          period: fromDate || toDate ? "custom" : "all",
          startDate: fromDate || undefined,
          endDate: toDate || undefined,
        });

        if (res?.data?.downloadUrl) {
          window.open(res.data.downloadUrl, "_blank");
        } else {
          const exportRows = users;
          const headers = [
            "S.No",
            "Name",
            "Unique ID",
            "Email",
            "Mobile No",
            "Gender",
            "Passing Year",
            "Current State",
            "Current City",
            "Birthplace State",
            "College State",
            "10th %",
            "12th %",
            "College Name",
            "Degree",
            "Internship Exp",
            "Full Time Exp",
            "Total Exp",
            "Looking For Role",
            "Opportunities",
            "Open to Work",
            "Status",
          ];
          const rows = exportRows.map((u) => [
            u.sNo,
            `"${u.name}"`,
            `"${u.uniqueId}"`,
            `"${u.email}"`,
            `"${u.mobileNo}"`,
            `"${u.gender}"`,
            `"${u.passingYear}"`,
            `"${u.currentState}"`,
            `"${u.currentCity}"`,
            `"${u.birthplaceState}"`,
            `"${u.collegeState}"`,
            `"${u.tenthPercentage}"`,
            `"${u.twelfthPercentage}"`,
            `"${u.collegeName}"`,
            `"${u.degree}"`,
            `"${u.internshipExp}"`,
            `"${u.fullTimeExp}"`,
            `"${u.totalExp}"`,
            `"${u.whichRoleLookingFor || "N/A"}"`,
            `"${u.opportunities || "internship"}"`,
            `"${String(u.openToWork || "").toLowerCase().includes("no") ? "No" : "Yes"}"`,
            `"${u.status}"`,
          ]);

          const csvContent =
            "data:text/csv;charset=utf-8," +
            [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
          const encodedUri = encodeURI(csvContent);
          const link = document.createElement("a");
          link.setAttribute("href", encodedUri);
          link.setAttribute(
            "download",
            `hireshala_candidates_${new Date().toISOString().slice(0, 10)}.csv`
          );
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } catch (err) {
        console.error("Export error:", err);
        toast.error("Failed to export candidates");
      }
    },
    [debouncedSearch, filters, users, fromDate, toDate]
  );

  // Dedicated export handler for individual metric categories
  const handleExportByMetric = useCallback(
    async (metricId, label) => {
      try {
        const todayStr = new Date().toISOString().slice(0, 10);
        let exportData = [...users];

        if (metricId === "today") {
          exportData = exportData.filter((u) => String(u.createdAt || "").slice(0, 10) === todayStr);
        } else if (metricId === "incomplete") {
          exportData = exportData.filter((u) => !u.profileCompleted);
        } else if (metricId === "completed") {
          exportData = exportData.filter((u) => u.profileCompleted);
        }

        const headers = [
          "S.No",
          "Name",
          "Unique ID",
          "Email",
          "Mobile No",
          "Gender",
          "Passing Year",
          "Current State",
          "Current City",
          "Degree",
          "Status",
          "Created Date",
        ];

        const rows = exportData.map((u, i) => [
          i + 1,
          `"${u.name || ""}"`,
          `"${u.uniqueId || ""}"`,
          `"${u.email || ""}"`,
          `"${u.mobileNo || ""}"`,
          `"${u.gender || ""}"`,
          `"${u.passingYear || ""}"`,
          `"${u.currentState || ""}"`,
          `"${u.currentCity || ""}"`,
          `"${u.degree || ""}"`,
          `"${u.status}"`,
          `"${u.createdAt || ""}"`,
        ]);

        const csvContent =
          "data:text/csv;charset=utf-8," +
          [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        const safeSlug = (label || metricId)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "_");
        link.setAttribute("download", `hireshala_${safeSlug}_${todayStr}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.error("Metric export error:", err);
      }
    },
    [users]
  );

  // Add new candidate account via API
  const handleAddUser = useCallback(
    async (newUser) => {
      try {
        const parts = (newUser.name || "").trim().split(" ");
        const firstName = parts[0] || "Candidate";
        const lastName = parts.slice(1).join(" ") || "User";
        await apiCreateStudent({
          email: newUser.email,
          firstName,
          lastName,
          contactNumber: newUser.mobileNo,
          gender: newUser.gender,
        });
        toast.success(`Candidate ${newUser.name} created successfully`);
        await fetchUsers();
        await fetchStats();
      } catch (err) {
        console.error("Error creating student:", err);
        setUsers((prev) => [newUser, ...prev]);
        setTotalCount((prev) => prev + 1);
      }
    },
    [fetchUsers, fetchStats]
  );

  // Open Block / Unblock Modal
  const handleOpenBlock = useCallback((user) => {
    setUserToActOn(user);
    setIsBlockModalOpen(true);
  }, []);

  // Confirm Block / Unblock
  const handleConfirmBlock = useCallback(
    async (userId, shouldBlock, reason, fullUser) => {
      const targetId = userId || fullUser?.candidateId || fullUser?.id || fullUser?._id;
      try {
        if (targetId) {
          await apiToggleStudentStatus(targetId, { isBlocked: shouldBlock, reason });
        }
        setUsers((prev) =>
          prev.map((u) => {
            if (
              String(u.id) === String(targetId) ||
              String(u._id) === String(targetId) ||
              String(u.candidateId) === String(targetId) ||
              u.uniqueId === targetId
            ) {
              return {
                ...u,
                isBlocked: shouldBlock,
                status: shouldBlock
                  ? "Blocked"
                  : u.profileCompleted
                    ? "Complete Profile"
                    : "Incomplete Profile",
              };
            }
            return u;
          })
        );
        await fetchStats();
        toast.success(
          shouldBlock
            ? "Candidate account blocked successfully"
            : "Candidate account unblocked successfully"
        );
      } catch (err) {
        console.error("Failed to update student status:", err);
        toast.error("Failed to update candidate status");
      }
    },
    [fetchStats]
  );

  // Open Delete Modal
  const handleOpenDelete = useCallback((user) => {
    setUserToActOn(user);
    setIsDeleteModalOpen(true);
  }, []);

  // Confirm Delete
  const handleConfirmDelete = useCallback(
    async (userId, fullUser) => {
      const targetId = userId || fullUser?.candidateId || fullUser?.id || fullUser?._id;
      try {
        if (targetId) {
          await apiDeleteStudent(targetId);
        }
        setUsers((prev) =>
          prev.filter(
            (u) =>
              String(u.id) !== String(targetId) &&
              String(u._id) !== String(targetId) &&
              String(u.candidateId) !== String(targetId) &&
              u.uniqueId !== targetId
          )
        );
        setTotalCount((prev) => Math.max(0, prev - 1));
        await fetchStats();
        toast.success("Candidate account deleted successfully");
      } catch (err) {
        console.error("Failed to delete candidate:", err);
        toast.error("Failed to delete candidate account");
      }
    },
    [fetchStats]
  );

  // Update candidate profile changes
  const handleUpdateUser = useCallback((updatedUser) => {
    if (!updatedUser) return;
    setUsers((prev) =>
      prev.map((u) =>
        u.id === updatedUser.id || u.uniqueId === updatedUser.uniqueId
          ? { ...u, ...updatedUser }
          : u
      )
    );
  }, []);

  return (
    <div className="space-y-5 font-['Inter',sans-serif]">
      {/* 1. Header with View Toggle (Table View vs Interactive Analytics) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Student Accounts
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage registered candidates, real-time profile completion status, and visual talent analytics.
          </p>
        </div>

        {/* View Switcher: Data Table vs Interactive Analytics */}
        <div className="inline-flex rounded-xl border border-slate-200/90 bg-slate-50/80 p-1 text-xs shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveTab("table")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === "table"
                ? "bg-white text-[#0A58D0] shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Accounts Table</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("analytics")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              activeTab === "analytics"
                ? "bg-white text-[#0A58D0] shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Interactive Analytics</span>
          </button>
        </div>
      </div>

      {/* 2. Top 6 Metric Cards with click-to-filter & 1-click export */}
      <UserManagementStats
        stats={stats}
        activeMetric={activeMetricFilter}
        onSelectMetric={handleSelectMetric}
        onExportMetric={handleExportByMetric}
      />

      {/* 3. Conditional Tab Content: Interactive Analytics vs Data Table */}
      {activeTab === "analytics" ? (
        <StudentAccountsAnalytics
          period="all"
          onRefreshStats={() => { void fetchStats(); }}
        />
      ) : (
        <div className="rounded-2xl border border-slate-200/90 bg-white shadow-2xs flex flex-col">
          <UserManagementFilters
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            tableData={users}
            fromDate={fromDate}
            onFromDateChange={handleFromDateChange}
            toDate={toDate}
            onToDateChange={handleToDateChange}
            onResetAll={handleResetAll}
            onExport={handleExport}
            onExportByMetric={handleExportByMetric}
          />

          <UserManagementTable
            users={users}
            totalCount={totalCount}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
            isLoading={isLoading}
            onBlock={handleOpenBlock}
            onDelete={handleOpenDelete}
            onUpdateUser={handleUpdateUser}
          />
        </div>
      )}

      {/* Modals: Add User, Block User, Delete User */}
      <AddUserModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddUser={handleAddUser}
      />

      <BlockUserModal
        isOpen={isBlockModalOpen}
        user={userToActOn}
        onClose={() => {
          setIsBlockModalOpen(false);
          setUserToActOn(null);
        }}
        onConfirm={handleConfirmBlock}
      />

      <DeleteUserModal
        isOpen={isDeleteModalOpen}
        user={userToActOn}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setUserToActOn(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default StudentAccountStatus;
