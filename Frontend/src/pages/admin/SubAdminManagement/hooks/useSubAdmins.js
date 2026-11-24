import { useState, useMemo, useCallback, useDeferredValue } from "react";
import { usePagination } from "../../../../components/admin/common";
import {
  ADMIN_PORTAL_MODULES,
  buildPermissions,
  normalizePermissions,
} from "../subAdminModules";

const STORAGE_KEY = "hireshala_admin_sub_admins_v1";

const ALL_MODULE_IDS = ADMIN_PORTAL_MODULES.map((m) => m.id);

const INITIAL_SUB_ADMINS = [
  {
    id: 1,
    name: "Rohan Sharma",
    email: "rohan@Hireshala.com",
    mobile: "9876543210",
    password: "siddhant",
    role: "HR Manager",
    createdAt: "2026-09-02",
    date: "2026-11-20",
    status: "Active",
    permissions: buildPermissions(["dashboard", "user_management", "career_support"]),
  },
  {
    id: 2,
    name: "Anjanay Verma",
    email: "anjanay@Hireshala.com",
    mobile: "9811223344",
    password: "siddhant",
    role: "Operations Admin",
    createdAt: "2026-09-01",
    date: "2026-12-15",
    status: "Active",
    permissions: buildPermissions(ALL_MODULE_IDS, { view: true, edit: true }),
  },
  {
    id: 3,
    name: "Vikram Singh",
    email: "vikram@Hireshala.com",
    mobile: "9822334455",
    password: "siddhant",
    role: "Placement Officer",
    createdAt: "2026-08-30",
    date: "2026-11-30",
    status: "Active",
    permissions: buildPermissions([
      "dashboard",
      "tpo_college_list",
      "selected_students_tracker",
      "company_list",
    ]),
  },
  {
    id: 4,
    name: "Priya Sharma",
    email: "priya@Hireshala.com",
    mobile: "9833445566",
    password: "siddhant",
    role: "Support Executive",
    createdAt: "2026-08-28",
    date: "2026-10-15",
    status: "Inactive",
    permissions: buildPermissions(["dashboard", "student_contact_us_enquiry"]),
  },
  {
    id: 5,
    name: "Rahul Mehta",
    email: "rahul@Hireshala.com",
    mobile: "9844556677",
    password: "siddhant",
    role: "Recruiter Coordinator",
    createdAt: "2026-08-25",
    date: "2026-12-01",
    status: "Active",
    permissions: buildPermissions([
      "dashboard",
      "recruiter_accounts_status",
      "jobs_posted_list",
      "internships_posted_list",
    ]),
  },
  {
    id: 6,
    name: "Aman Gupta",
    email: "aman@Hireshala.com",
    mobile: "9855667788",
    password: "siddhant",
    role: "Operations Admin",
    createdAt: "2026-08-23",
    date: "2026-12-20",
    status: "Active",
    permissions: buildPermissions([
      "dashboard",
      "managed_hiring_control",
      "manager_control",
      "managed_hiring_enquiry",
    ]),
  },
  {
    id: 7,
    name: "Neha Kapoor",
    email: "neha@Hireshala.com",
    mobile: "9866778899",
    password: "siddhant",
    role: "Program Manager",
    createdAt: "2026-08-20",
    date: "2026-11-25",
    status: "Active",
    permissions: buildPermissions([
      "dashboard",
      "internship_program_enquiry",
      "internship_program_enrolls",
      "corporate_launchpad_enquiry",
      "corporate_launchpad_enrolls",
    ]),
  },
  {
    id: 8,
    name: "Arjun Malhotra",
    email: "arjun@Hireshala.com",
    mobile: "9877889900",
    password: "siddhant",
    role: "Support Executive",
    createdAt: "2026-08-18",
    date: "2026-10-10",
    status: "Inactive",
    permissions: buildPermissions(["dashboard", "student_contact_us_enquiry"]),
  },
  {
    id: 9,
    name: "Sneha Patel",
    email: "sneha@Hireshala.com",
    mobile: "9888990011",
    password: "siddhant",
    role: "Finance Executive",
    createdAt: "2026-08-16",
    date: "2026-12-31",
    status: "Active",
    permissions: buildPermissions([
      "dashboard",
      "payment_management",
      "pricing_control",
    ]),
  },
  {
    id: 10,
    name: "Karan Joshi",
    email: "karan@Hireshala.com",
    mobile: "9899001122",
    password: "siddhant",
    role: "Corporate Relations",
    createdAt: "2026-08-14",
    date: "2026-12-10",
    status: "Active",
    permissions: buildPermissions([
      "dashboard",
      "company_list",
      "managed_hiring_enquiry",
    ]),
  },
  {
    id: 11,
    name: "Pooja Verma",
    email: "pooja@Hireshala.com",
    mobile: "9810112233",
    password: "siddhant",
    role: "HR Manager",
    createdAt: "2026-08-12",
    date: "2026-11-28",
    status: "Active",
    permissions: buildPermissions([
      "dashboard",
      "user_management",
      "selected_students_tracker",
    ]),
  },
  {
    id: 12,
    name: "Aditi Singh",
    email: "aditi@Hireshala.com",
    mobile: "9820223344",
    password: "siddhant",
    role: "Placement Officer",
    createdAt: "2026-08-08",
    date: "2026-10-05",
    status: "Inactive",
    permissions: buildPermissions(["dashboard", "tpo_college_list"]),
  },
];

const loadInitialSubAdmins = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SUB_ADMINS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return INITIAL_SUB_ADMINS;
    }
    return parsed.map((item) => ({
      ...item,
      permissions: normalizePermissions(item.permissions),
    }));
  } catch {
    return INITIAL_SUB_ADMINS;
  }
};

export function useSubAdmins() {
  const [adminsList, setAdminsList] = useState(loadInitialSubAdmins);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const deferredSearch = useDeferredValue(searchTerm);

  const persistAdmins = useCallback((updater) => {
    setAdminsList((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const stats = useMemo(() => {
    let active = 0;
    let inactive = 0;
    adminsList.forEach((admin) => {
      if (admin.status === "Active") active += 1;
      else inactive += 1;
    });
    return {
      total: adminsList.length,
      active,
      inactive,
    };
  }, [adminsList]);

  const filteredAdmins = useMemo(() => {
    const query = deferredSearch.trim().toLowerCase();
    return adminsList.filter((admin) => {
      if (statusFilter !== "all" && admin.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      return (
        admin.name?.toLowerCase().includes(query) ||
        admin.email?.toLowerCase().includes(query) ||
        admin.role?.toLowerCase().includes(query)
      );
    });
  }, [adminsList, deferredSearch, statusFilter]);

  const {
    paginatedItems: paginatedAdmins,
    currentPage,
    totalPages,
    totalItems,
    rowsPerPage,
    setCurrentPage,
    setRowsPerPage: handleRowsPerPageChange,
    resetPage,
  } = usePagination(filteredAdmins, 10);

  const handleSearchChange = useCallback(
    (value) => {
      setSearchTerm(value);
      resetPage();
    },
    [resetPage]
  );

  const handleStatusFilterChange = useCallback(
    (value) => {
      setStatusFilter(value);
      resetPage();
    },
    [resetPage]
  );

  const saveSubAdmin = useCallback(
    (savedData, mode = "create") => {
      if (mode === "edit" && savedData.id) {
        persistAdmins((prev) =>
          prev.map((admin) =>
            admin.id === savedData.id
              ? {
                  ...admin,
                  name: savedData.fullName,
                  email: savedData.email,
                  mobile: savedData.mobile,
                  role: savedData.role,
                  password: savedData.password
                    ? savedData.password
                    : admin.password,
                  date: savedData.expiryDate,
                  status: savedData.accountStatus,
                  permissions: normalizePermissions(savedData.permissions),
                }
              : admin
          )
        );
        return;
      }

      const todayIso = new Date().toISOString().slice(0, 10);
      const newEntry = {
        id: Date.now(),
        name: savedData.fullName,
        email: savedData.email,
        mobile: savedData.mobile,
        password: savedData.password,
        role: savedData.role,
        createdAt: todayIso,
        date: savedData.expiryDate,
        status: savedData.accountStatus || "Active",
        permissions: normalizePermissions(savedData.permissions),
      };
      persistAdmins((prev) => [newEntry, ...prev]);
      resetPage();
    },
    [persistAdmins, resetPage]
  );

  return {
    admins: paginatedAdmins,
    allAdmins: adminsList,
    filteredAdmins,
    stats,
    totalItems,
    totalPages,
    currentPage,
    rowsPerPage,
    searchTerm,
    statusFilter,
    setCurrentPage,
    handleSearchChange,
    handleStatusFilterChange,
    handleRowsPerPageChange,
    saveSubAdmin,
  };
}

