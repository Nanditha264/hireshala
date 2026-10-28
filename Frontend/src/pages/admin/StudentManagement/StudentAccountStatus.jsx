import React, { useState, useEffect, useCallback, useMemo } from "react";
import { UserPlus } from "lucide-react";
import UserManagementStats from "./components/UserManagementStats";
import UserManagementFilters from "./components/UserManagementFilters";
import UserManagementTable from "./components/UserManagementTable";
import AddUserModal from "./components/AddUserModal";
import DeleteUserModal from "./components/DeleteUserModal";
import BlockUserModal from "./components/BlockUserModal";
import {
  DEFAULT_USER_STATS,
  MOCK_USERS_DATA,
} from "./data/userManagementMockData";
import {
  getCandidateAccountStats,
  getCandidatesList,
  exportCandidatesData,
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

const StudentAccountStatus = () => {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [stats, setStats] = useState(DEFAULT_USER_STATS);
  const [activeMetricFilter, setActiveMetricFilter] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(4892);
  const [serverUsers, setServerUsers] = useState(null);
  const [localUsers, setLocalUsers] = useState(MOCK_USERS_DATA);

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const [userToActOn, setUserToActOn] = useState(null);

  // Load account stats from backend or fallback to default
  const fetchStats = useCallback(async () => {
    try {
      const res = await getCandidateAccountStats();
      if (res && res.success && res.data) {
        const statsData = res.data.data || res.data;
        if (statsData) {
          setStats((prev) => ({
            totalAccountsCreated:
              statsData.totalAccounts?.toLocaleString() ||
              prev.totalAccountsCreated,
            accountsCreatedToday:
              statsData.newCandidates?.toLocaleString() ||
              prev.accountsCreatedToday,
            accountsCreatedThisMonth:
              statsData.internshipProgram?.toLocaleString() ||
              prev.accountsCreatedThisMonth,
            accountsCreatedThisYear:
              statsData.corporateLaunchpad?.toLocaleString() ||
              prev.accountsCreatedThisYear,
            incompleteProfile:
              statsData.incompleteProfile?.toLocaleString() ||
              prev.incompleteProfile,
            completedProfile:
              statsData.completeProfile?.toLocaleString() ||
              prev.completedProfile,
          }));
        }
      }
    } catch {
      // Gracefully retain default stats
    }
  }, []);

  // Fetch users from backend with safe data normalization
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchQuery,
        ...filters,
        period:
          activeMetricFilter === "today"
            ? "today"
            : activeMetricFilter === "month"
              ? "last_month"
              : undefined,
        profileStatus:
          activeMetricFilter === "completed" || filters.status === "Complete Profile"
            ? "complete"
            : activeMetricFilter === "incomplete" || filters.status === "Incomplete Profile"
              ? "incomplete"
              : undefined,
      };
      const res = await getCandidatesList(params);
      const rawStudents =
        res?.data?.data?.students ||
        res?.data?.students ||
        res?.data?.users;

      if (Array.isArray(rawStudents) && rawStudents.length > 0) {
        // Normalize backend students to 20-column table format
        const normalized = rawStudents.map((s, idx) => ({
          id: s._id || s.candidateId || idx + 1,
          sNo: (currentPage - 1) * pageSize + idx + 1,
          name:
            s.name ||
            `${s.firstName || ""} ${s.lastName || ""}`.trim() ||
            "Candidate",
          uniqueId: s.uniqueId || `HRS${String(idx + 1).padStart(5, "0")}`,
          email: s.email || "N/A",
          mobileNo: s.mobileNo || s.contactNumber || "N/A",
          gender: s.gender || "Other",
          passingYear: s.passingYear || "N/A",
          currentState: s.currentState || s.state || "N/A",
          currentCity: s.currentCity || s.city || "N/A",
          birthplaceState: s.birthplaceState || s.birthplace || "N/A",
          collegeState: s.collegeState || s.collegeLocation || "N/A",
          tenthPercentage: (() => {
            const v = s.tenthPercentage;
            if (!v || v === "N/A") return "N/A";
            if (v === "Above 60%" || v === "Below 60%") return v;
            const n = parseFloat(String(v).replace("%", ""));
            return !isNaN(n) ? (n >= 60 ? "Above 60%" : "Below 60%") : v;
          })(),
          twelfthPercentage: (() => {
            const v = s.twelfthPercentage;
            if (!v || v === "N/A") return "N/A";
            if (v === "Above 60%" || v === "Below 60%") return v;
            const n = parseFloat(String(v).replace("%", ""));
            return !isNaN(n) ? (n >= 60 ? "Above 60%" : "Below 60%") : v;
          })(),
          collegeName: s.collegeName || s.college || "N/A",
          degree: s.degree || s.course || "N/A",
          internshipExp: s.internshipExp || "No",
          fullTimeExp: s.fullTimeExp || "No",
          totalExp: s.totalExp || "0-1 yrs",
          preferredProfile: s.preferredProfile || s.lookingFor || "N/A",
          whichRoleLookingFor:
            (Array.isArray(s.preferredRoles) && s.preferredRoles.length
              ? s.preferredRoles.join(", ")
              : s.preferredRoles) ||
            s.whichRoleLookingFor ||
            s.role ||
            s.preferredProfile ||
            s.lookingFor ||
            "N/A",
          status:
            s.status === "Complete Profile" ||
              s.status === "Completed" ||
              s.status === "Active" ||
              s.profileCompleted === true
              ? "Complete Profile"
              : "Incomplete Profile",
          profileCompleted: Boolean(
            s.profileCompleted ||
            s.status === "Complete Profile" ||
            s.status === "Completed" ||
            s.status === "Active"
          ),
          profilePercentage:
            s.profileCompletionPercentage ??
            s.profilePercentage ??
            s.percentage ??
            (s.status === "Complete Profile" || s.profileCompleted === true ? 100 : 45),
          createdAt: s.createdAt ? String(s.createdAt).slice(0, 10) : "",
        }));

        setServerUsers(normalized);
        const total =
          res?.data?.data?.pagination?.total ||
          res?.data?.pagination?.total ||
          res?.data?.totalCount;
        if (typeof total === "number") {
          setTotalCount(total);
        }
      } else {
        setServerUsers(null);
      }
    } catch {
      setServerUsers(null);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, pageSize, searchQuery, filters, activeMetricFilter]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Client-side filtering fallback for mock data
  const filteredMockUsers = useMemo(() => {
    let result = [...localUsers];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter((u) => {
        if (!u) return false;
        return Object.entries(u).some(([key, val]) => {
          if (key === "id" || val === null || val === undefined) return false;
          return String(val).toLowerCase().includes(query);
        });
      });
    }

    if (filters.gender && filters.gender !== "All Genders") {
      result = result.filter((u) => u && u.gender === filters.gender);
    }
    if (filters.passingYear && filters.passingYear !== "All Years") {
      result = result.filter((u) => u && u.passingYear === filters.passingYear);
    }
    if (filters.currentState && filters.currentState !== "All States") {
      result = result.filter((u) => u && u.currentState === filters.currentState);
    }
    if (filters.birthplaceState && filters.birthplaceState !== "All States") {
      result = result.filter(
        (u) => u && u.birthplaceState === filters.birthplaceState
      );
    }
    if (filters.collegeState && filters.collegeState !== "All States") {
      result = result.filter((u) => u && u.collegeState === filters.collegeState);
    }
    if (filters.degree && filters.degree !== "All Degrees") {
      result = result.filter((u) => u && u.degree === filters.degree);
    }
    if (filters.tenthPercentage) {
      if (filters.tenthPercentage === "Above 60%") {
        result = result.filter(
          (u) =>
            u &&
            (u.tenthPercentage === "Above 60%" ||
              (!isNaN(parseFloat(u.tenthPercentage)) && parseFloat(u.tenthPercentage) >= 60))
        );
      } else if (filters.tenthPercentage === "Below 60%") {
        result = result.filter(
          (u) =>
            u &&
            (u.tenthPercentage === "Below 60%" ||
              (!isNaN(parseFloat(u.tenthPercentage)) && parseFloat(u.tenthPercentage) < 60))
        );
      }
    }
    if (filters.twelfthPercentage) {
      if (filters.twelfthPercentage === "Above 60%") {
        result = result.filter(
          (u) =>
            u &&
            (u.twelfthPercentage === "Above 60%" ||
              (!isNaN(parseFloat(u.twelfthPercentage)) && parseFloat(u.twelfthPercentage) >= 60))
        );
      } else if (filters.twelfthPercentage === "Below 60%") {
        result = result.filter(
          (u) =>
            u &&
            (u.twelfthPercentage === "Below 60%" ||
              (!isNaN(parseFloat(u.twelfthPercentage)) && parseFloat(u.twelfthPercentage) < 60))
        );
      }
    }
    if (filters.internshipExp && filters.internshipExp !== "All Options") {
      result = result.filter((u) => u && u.internshipExp === filters.internshipExp);
    }
    if (filters.fullTimeExp && filters.fullTimeExp !== "All Options") {
      result = result.filter((u) => u && u.fullTimeExp === filters.fullTimeExp);
    }
    if (filters.totalExp && filters.totalExp !== "All Ranges") {
      result = result.filter((u) => u && u.totalExp === filters.totalExp);
    }
    if (filters.opportunities && filters.opportunities !== "All Opportunities") {
      result = result.filter(
        (u) =>
          u &&
          String(u.opportunities || u.opportunity || "")
            .toLowerCase() === filters.opportunities.toLowerCase()
      );
    }
    if (filters.openToWork && filters.openToWork !== "All Options") {
      result = result.filter((u) => {
        if (!u) return false;
        const isOpen =
          String(u.openToWork || "").trim().toLowerCase() === "yes" ||
          String(u.openToWork || "").trim().toLowerCase().includes("open");
        const filterIsOpen = filters.openToWork.toLowerCase() === "yes";
        return filterIsOpen ? isOpen : !isOpen;
      });
    }
    if (filters.status && filters.status !== "All Statuses") {
      result = result.filter((u) => {
        if (!u) return false;
        const isComplete =
          u.status === "Complete Profile" ||
          u.status === "Completed" ||
          u.status === "Active" ||
          u.profileCompleted === true;
        return filters.status === "Complete Profile" ? isComplete : !isComplete;
      });
    }

    if (fromDate || toDate) {
      result = result.filter((u) => {
        const itemDate = u.createdDate || u.createdAt;
        if (!itemDate) return true;
        const dStr = String(itemDate).slice(0, 10);
        if (fromDate && toDate) {
          return dStr >= fromDate && dStr <= toDate;
        }
        if (fromDate) {
          return dStr >= fromDate;
        }
        if (toDate) {
          return dStr <= toDate;
        }
        return true;
      });
    }

    // Filter by Top Metric Card selection
    if (activeMetricFilter && activeMetricFilter !== "total") {
      const todayStr = new Date().toISOString().slice(0, 10);
      const currentYearMonth = todayStr.slice(0, 7);
      const currentYear = todayStr.slice(0, 4);

      if (activeMetricFilter === "today") {
        result = result.filter((u) => {
          const d = String(u.createdAt || u.createdDate || "").slice(0, 10);
          return d === todayStr;
        });
      } else if (activeMetricFilter === "month") {
        result = result.filter((u) => {
          const d = String(u.createdAt || u.createdDate || "").slice(0, 7);
          return d === currentYearMonth;
        });
      } else if (activeMetricFilter === "year") {
        result = result.filter((u) => {
          const d = String(u.createdAt || u.createdDate || "").slice(0, 4);
          return d === currentYear;
        });
      } else if (activeMetricFilter === "incomplete") {
        result = result.filter((u) => {
          const isComplete =
            u.status === "Complete Profile" ||
            u.status === "Completed" ||
            u.status === "Active" ||
            u.profileCompleted === true;
          return !isComplete;
        });
      } else if (activeMetricFilter === "completed") {
        result = result.filter((u) => {
          const isComplete =
            u.status === "Complete Profile" ||
            u.status === "Completed" ||
            u.status === "Active" ||
            u.profileCompleted === true;
          return isComplete;
        });
      }
    }

    return result;
  }, [localUsers, searchQuery, filters, fromDate, toDate, activeMetricFilter]);

  const paginatedMockUsers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMockUsers.slice(start, start + pageSize).map((u, i) => ({
      ...u,
      sNo: start + i + 1,
    }));
  }, [filteredMockUsers, currentPage, pageSize]);

  const displayedUsers = serverUsers || paginatedMockUsers;
  const currentTotal = serverUsers ? totalCount : filteredMockUsers.length;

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
    fetchStats();
  }, [handleResetFilters, fetchStats]);

  const handlePageChange = useCallback((newPage) => {
    setCurrentPage(newPage);
  }, []);

  const handlePageSizeChange = useCallback((newSize) => {
    setPageSize(newSize);
    setCurrentPage(1);
  }, []);

  const handleExport = useCallback(
    async (format = "csv") => {
      try {
        const res = await exportCandidatesData({
          format,
          search: searchQuery,
          ...filters,
          profileStatus:
            filters.status === "Complete Profile"
              ? "complete"
              : filters.status === "Incomplete Profile"
                ? "incomplete"
                : undefined,
        });
        if (res && res.data && res.data.downloadUrl) {
          window.open(res.data.downloadUrl, "_blank");
        } else {
          // Client-side export fallback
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
          const rows = displayedUsers.map((u) => [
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
            `"${u.whichRoleLookingFor || u.role || u.preferredProfile || "N/A"}"`,
            `"${u.opportunities || u.opportunity || "internship"}"`,
            `"${String(u.openToWork || "").toLowerCase().includes("no") ? "No" : "Yes"}"`,
            `"${u.status === "Complete Profile" ||
              u.status === "Completed" ||
              u.status === "Active" ||
              u.profileCompleted === true
              ? "Complete Profile"
              : "Incomplete Profile"
            }"`,
          ]);

          const csvContent =
            "data:text/csv;charset=utf-8," +
            [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
          const encodedUri = encodeURI(csvContent);
          const link = document.createElement("a");
          link.setAttribute("href", encodedUri);
          link.setAttribute(
            "download",
            `hireshala_users_${new Date().toISOString().slice(0, 10)}.csv`
          );
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      } catch (err) {
        console.error("Export error:", err);
      }
    },
    [searchQuery, filters, displayedUsers]
  );

  // Dedicated export handler for individual metric categories
  const handleExportByMetric = useCallback(
    async (metricId, label) => {
      try {
        const todayStr = new Date().toISOString().slice(0, 10);
        const currentYearMonth = todayStr.slice(0, 7);
        const currentYear = todayStr.slice(0, 4);

        // Filter the pool of users according to the chosen metric
        const basePool = serverUsers || MOCK_USERS_DATA;
        let exportData = [...basePool];

        if (metricId === "today") {
          exportData = exportData.filter((u) => {
            const d = String(u.createdAt || u.createdDate || "").slice(0, 10);
            return d === todayStr;
          });
        } else if (metricId === "month") {
          exportData = exportData.filter((u) => {
            const d = String(u.createdAt || u.createdDate || "").slice(0, 7);
            return d === currentYearMonth;
          });
        } else if (metricId === "year") {
          exportData = exportData.filter((u) => {
            const d = String(u.createdAt || u.createdDate || "").slice(0, 4);
            return d === currentYear;
          });
        } else if (metricId === "incomplete") {
          exportData = exportData.filter((u) => {
            const isComplete =
              u.status === "Complete Profile" ||
              u.status === "Completed" ||
              u.status === "Active" ||
              u.profileCompleted === true;
            return !isComplete;
          });
        } else if (metricId === "completed") {
          exportData = exportData.filter((u) => {
            const isComplete =
              u.status === "Complete Profile" ||
              u.status === "Completed" ||
              u.status === "Active" ||
              u.profileCompleted === true;
            return isComplete;
          });
        }

        // Generate CSV file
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
          `"${u.birthplaceState || ""}"`,
          `"${u.collegeState || ""}"`,
          `"${u.tenthPercentage || ""}"`,
          `"${u.twelfthPercentage || ""}"`,
          `"${u.collegeName || ""}"`,
          `"${u.degree || ""}"`,
          `"${u.internshipExp || ""}"`,
          `"${u.fullTimeExp || ""}"`,
          `"${u.totalExp || ""}"`,
          `"${u.whichRoleLookingFor || u.role || u.preferredProfile || "N/A"}"`,
          `"${u.opportunities || u.opportunity || "internship"}"`,
          `"${String(u.openToWork || "").toLowerCase().includes("no") ? "No" : "Yes"}"`,
          `"${u.status === "Complete Profile" ||
            u.status === "Completed" ||
            u.status === "Active" ||
            u.profileCompleted === true
            ? "Complete Profile"
            : "Incomplete Profile"
          }"`,
          `"${u.createdAt || u.createdDate || ""}"`,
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
    [serverUsers, localUsers]
  );

  // Add new candidate account
  const handleAddUser = useCallback((newUser) => {
    setLocalUsers((prev) => [newUser, ...prev]);
    setTotalCount((prev) => prev + 1);
    setStats((prev) => ({
      ...prev,
      totalAccountsCreated: (
        (parseInt(String(prev.totalAccountsCreated).replace(/,/g, ""), 10) || 0) + 1
      ).toLocaleString(),
      accountsCreatedToday: (
        (parseInt(String(prev.accountsCreatedToday).replace(/,/g, ""), 10) || 0) + 1
      ).toLocaleString(),
    }));
  }, []);

  // Open Block / Unblock Modal
  const handleOpenBlock = useCallback((user) => {
    setUserToActOn(user);
    setIsBlockModalOpen(true);
  }, []);

  // Confirm Block / Unblock
  const handleConfirmBlock = useCallback(
    (userId, shouldBlock, reason, fullUser) => {
      const matcher = (u) => {
        if (!u) return false;
        if (userId && (u.id === userId || String(u.id) === String(userId))) return true;
        if (userId && u._id && (u._id === userId || String(u._id) === String(userId))) return true;
        if (userId && u.uniqueId && u.uniqueId === userId) return true;
        if (fullUser) {
          if (fullUser.id && (u.id === fullUser.id || String(u.id) === String(fullUser.id))) return true;
          if (fullUser.uniqueId && u.uniqueId === fullUser.uniqueId) return true;
          if (fullUser.email && u.email && u.email === fullUser.email) return true;
        }
        return false;
      };

      setLocalUsers((prev) =>
        prev.map((u) => {
          if (matcher(u)) {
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

      if (serverUsers) {
        setServerUsers((prev) =>
          prev.map((u) => {
            if (matcher(u)) {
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
      }

      toast.success(
        shouldBlock
          ? "Candidate account blocked successfully"
          : "Candidate account unblocked successfully"
      );
    },
    [serverUsers]
  );

  // Open Delete Modal
  const handleOpenDelete = useCallback((user) => {
    setUserToActOn(user);
    setIsDeleteModalOpen(true);
  }, []);

  // Confirm Delete
  const handleConfirmDelete = useCallback(
    (userId, fullUser) => {
      const matcher = (u) => {
        if (!u) return false;
        if (userId && (u.id === userId || String(u.id) === String(userId))) return true;
        if (userId && u._id && (u._id === userId || String(u._id) === String(userId))) return true;
        if (userId && u.uniqueId && u.uniqueId === userId) return true;
        if (fullUser) {
          if (fullUser.id && (u.id === fullUser.id || String(u.id) === String(fullUser.id))) return true;
          if (fullUser.uniqueId && u.uniqueId === fullUser.uniqueId) return true;
        }
        return false;
      };

      setLocalUsers((prev) => prev.filter((u) => !matcher(u)));
      if (serverUsers) {
        setServerUsers((prev) => prev.filter((u) => !matcher(u)));
      }
      setTotalCount((prev) => Math.max(0, prev - 1));
      setStats((prev) => ({
        ...prev,
        totalAccountsCreated: (
          Math.max(
            0,
            (parseInt(String(prev.totalAccountsCreated).replace(/,/g, ""), 10) || 0) - 1
          )
        ).toLocaleString(),
      }));
      toast.success("Candidate account deleted successfully");
    },
    [serverUsers]
  );

  // Update candidate profile changes
  const handleUpdateUser = useCallback((updatedUser) => {
    if (!updatedUser) return;
    setLocalUsers((prev) =>
      prev.map((u) =>
        u.id === updatedUser.id || u.uniqueId === updatedUser.uniqueId
          ? { ...u, ...updatedUser }
          : u
      )
    );
    if (serverUsers) {
      setServerUsers((prev) =>
        prev.map((u) =>
          u.id === updatedUser.id || u.uniqueId === updatedUser.uniqueId
            ? { ...u, ...updatedUser }
            : u
        )
      );
    }
  }, [serverUsers]);

  return (
    <div className="space-y-5">
      {/* 1. Page Title & Subtitle + Add Account Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500 font-normal mt-0.5">
            Monitor registered candidate accounts, credentials, educational profiles, and account statuses.
          </p>
        </div>


      </div>

      {/* 2. Top 6 Metric Cards with click-to-filter & 1-click export */}
      <UserManagementStats
        stats={stats}
        activeMetric={activeMetricFilter}
        onSelectMetric={handleSelectMetric}
        onExportMetric={handleExportByMetric}
      />

      {/* 3. Unified Filter Toolbar & Data Table Container */}
      <div className="rounded-2xl border border-slate-200/90 bg-white shadow-2xs flex flex-col">
        <UserManagementFilters
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          tableData={serverUsers || localUsers}
          fromDate={fromDate}
          onFromDateChange={handleFromDateChange}
          toDate={toDate}
          onToDateChange={handleToDateChange}
          onResetAll={handleResetAll}
          onExport={handleExport}
          onExportByMetric={handleExportByMetric}
        />

        <UserManagementTable
          users={displayedUsers}
          totalCount={currentTotal}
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
