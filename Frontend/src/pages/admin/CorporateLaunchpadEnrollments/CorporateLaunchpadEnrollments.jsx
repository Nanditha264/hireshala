import { useState, useMemo, useCallback, useEffect } from "react";
import toast from "react-hot-toast";
import { exportToCsv } from "../../../components/admin/common";
import LaunchpadStats from "./components/LaunchpadStats";
import LaunchpadToolbar, { LaunchpadStatusTabs } from "./components/LaunchpadToolbar";
import LaunchpadEnrollmentTable from "./components/LaunchpadEnrollmentTable";
import ViewProfileModal from "./components/ViewProfileModal";
import { AVATAR_COLORS } from "./data/launchpadEnrollmentsData";
import {
  getCorporateLaunchpadEnrollments,
  getCorporateLaunchpadEnrollmentProfile,
} from "../../../services/admin/corporate-launchpad-enrollments";

const mapBackendToStudent = (item, idx = 0) => {
  const firstName = item.firstName || item.candidate?.firstName || "Candidate";
  const lastName = item.lastName || item.candidate?.lastName || "";
  const fullName = `${firstName} ${lastName}`.trim();
  const initials = `${firstName[0] || ""}${lastName[0] || ""}`.toUpperCase() || "C";
  const email = item.email || item.candidate?.email || item.user?.email || "—";
  const phone = item.candidate?.personal?.contactNumber || item.phone || "—";
  const jobRole =
    item.application?.careerPreferences?.preferredJobRole ||
    item.candidate?.preferences?.preferredJobRole ||
    item.jobRole ||
    "Software Developer";

  const rawStatus = item.status || "PENDING";
  let currentStatus = "Not Approved";
  if (rawStatus === "COMPLETED") currentStatus = "Payment Completed";
  else if (rawStatus === "ONGOING") currentStatus = "Approved/Payment Due"; // countdown active
  else if (rawStatus === "REJECTED") currentStatus = "Rejected";
  else if (rawStatus === "PAYMENT_DUE") currentStatus = "Approved/Payment Due";
  else if (rawStatus === "PENDING") currentStatus = "Not Approved";

  const createdAt = item.createdAt ? new Date(item.createdAt) : new Date();
  const registrationDate = createdAt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const uniqueId = item.enrollmentId || `HLCP${String(idx + 1).padStart(5, "0")}`;

  return {
    id: item._id || item.enrollmentId || idx + 1,
    sNo: idx + 1,
    uniqueId,
    enrollmentId: item.enrollmentId || uniqueId,
    name: fullName,
    fullName,
    avatar: initials,
    avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length],
    email,
    phone,
    jobRole,
    registrationDate,
    approvedDate: item.startDate
      ? new Date(item.startDate).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—",
    paymentCompleteDate: item.completedAt
      ? new Date(item.completedAt).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "—",
    currentStatus,
    paidAmount:
      currentStatus === "Payment Completed" || currentStatus === "Onboarded"
        ? "₹1,20,000"
        : "₹1,000",
    totalAmount:
      currentStatus === "Payment Completed" || currentStatus === "Onboarded"
        ? "₹1,20,000"
        : "₹1,19,000",
    fee: 120000,
    program: "Corporate Launchpad",
    college: item.candidate?.academics?.highestEducation?.college || "University",
    degree: item.candidate?.academics?.highestEducation?.course || "Degree",
    payments: item.payments || [],
    rawBackendData: item,
  };
};

export default function EnrollLaunchpadProgram() {
  const [allStudents, setAllStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: "sNo", direction: "asc" });

  // Detail Modal state
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchEnrollments = useCallback(async () => {
    setIsLoading(true);
    try {
      const enrollmentRes = await getCorporateLaunchpadEnrollments({
        page: 1,
        limit: 100,
      });

      let liveStudents = [];
      if (
        enrollmentRes?.success &&
        Array.isArray(enrollmentRes?.data?.data || enrollmentRes?.data)
      ) {
        const rawList = enrollmentRes?.data?.data || enrollmentRes?.data;
        if (rawList.length > 0) {
          liveStudents = rawList.map((item, idx) => mapBackendToStudent(item, idx));
        }
      }

      setAllStudents(liveStudents);
    } catch {
      setAllStudents([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchEnrollments();
  }, [fetchEnrollments]);

  // Dynamic counts for status pills and stats cards
  const stats = useMemo(() => {
    const counts = {
      all: allStudents.length,
      rejected: 0,
      approved: 0,
      paymentDue: 0,
      paymentCompleted: 0,
      onboarded: 0,
    };

    allStudents.forEach((s) => {
      if (s.currentStatus === "Rejected") counts.rejected += 1;
      else if (s.currentStatus === "Not Approved" || s.currentStatus === "Approved")
        counts.approved += 1;
      else if (
        s.currentStatus === "Approved/Payment Due" ||
        s.currentStatus === "Payment Due"
      )
        counts.paymentDue += 1;
      else if (s.currentStatus === "Payment Completed") counts.paymentCompleted += 1;
      else if (s.currentStatus === "Onboarded") counts.onboarded += 1;
    });

    return counts;
  }, [allStudents]);

  // Handle Tab or Stat Card Selection
  const handleSelectStatus = useCallback((statusId) => {
    setActiveStatus(statusId);
    setCurrentPage(1);
  }, []);

  // Handle Search Input
  const handleSearchChange = useCallback((query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  }, []);

  // Handle Role Selection
  const handleRoleChange = useCallback((role) => {
    setSelectedRole(role);
    setCurrentPage(1);
  }, []);

  // Handle From Date Selection
  const handleFromDateChange = useCallback((date) => {
    setFromDate(date);
    setCurrentPage(1);
  }, []);

  // Handle To Date Selection
  const handleToDateChange = useCallback((date) => {
    setToDate(date);
    setCurrentPage(1);
  }, []);

  // Clear all applied filters
  const handleClearFilters = useCallback(() => {
    setActiveStatus("All");
    setSearchQuery("");
    setSelectedRole("All Roles");
    setFromDate("");
    setToDate("");
    setCurrentPage(1);
  }, []);

  // Column Sorting
  const handleSort = useCallback((key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  }, []);

  // Filtered and Sorted Students
  const filteredStudents = useMemo(() => {
    let list = [...allStudents];

    // Status filter
    if (activeStatus !== "All") {
      list = list.filter((s) => {
        if (activeStatus === "Not Approved") {
          return s.currentStatus === "Not Approved" || s.currentStatus === "Approved";
        }
        if (activeStatus === "Approved/Payment Due") {
          return (
            s.currentStatus === "Approved/Payment Due" ||
            s.currentStatus === "Payment Due"
          );
        }
        return s.currentStatus === activeStatus;
      });
    }

    // Role filter
    if (selectedRole !== "All Roles") {
      list = list.filter((s) => s.jobRole === selectedRole);
    }

    // Search query filter (name, email, phone, uniqueId)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.phone.toLowerCase().includes(q) ||
          s.uniqueId.toLowerCase().includes(q)
      );
    }

    // Bulletproof ISO YYYY-MM-DD converter
    const toIsoString = (dStr) => {
      if (!dStr) return "";
      if (/^\d{4}-\d{2}-\d{2}$/.test(dStr)) return dStr;
      const d = new Date(dStr);
      if (isNaN(d.getTime())) return "";
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${y}-${m}-${day}`;
    };

    // Date filter: From Date
    if (fromDate) {
      list = list.filter((s) => {
        const studentIso = toIsoString(s.registrationDate);
        return studentIso ? studentIso >= fromDate : false;
      });
    }

    // Date filter: To Date
    if (toDate) {
      list = list.filter((s) => {
        const studentIso = toIsoString(s.registrationDate);
        return studentIso ? studentIso <= toDate : false;
      });
    }

    // Sorting
    if (sortConfig.key) {
      list.sort((a, b) => {
        let valA = a[sortConfig.key];
        let valB = b[sortConfig.key];

        if (sortConfig.key === "paidAmount") {
          valA = parseInt(String(valA).replace(/[^0-9]/g, ""), 10) || 0;
          valB = parseInt(String(valB).replace(/[^0-9]/g, ""), 10) || 0;
        }

        if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
        if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return list;
  }, [
    allStudents,
    activeStatus,
    selectedRole,
    searchQuery,
    fromDate,
    toDate,
    sortConfig,
  ]);

  // Paginated chunk
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredStudents.slice(start, start + pageSize);
  }, [filteredStudents, currentPage, pageSize]);

  // Open Details Modal with live profile lookup if available
  const handleViewStudent = async (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
    if (student.enrollmentId && !String(student.enrollmentId).startsWith("HLCP")) {
      try {
        const res = await getCorporateLaunchpadEnrollmentProfile(student.enrollmentId);
        if (res.success && res.data) {
          // Backend returns { success, message, data: { ...enrollment } }
          const profileData = res.data?.data || res.data;
          setSelectedStudent((prev) => ({
            ...prev,
            ...profileData,
          }));
        }
      } catch {
        // Fallback to local student object
      }
    }
  };

  const handleExportCsv = useCallback(() => {
    if (!filteredStudents.length) {
      toast.error("No launchpad enrollments to export");
      return;
    }
    const headers = [
      "S.No",
      "Enrollment ID",
      "Student Name",
      "Email",
      "Contact No",
      "Target Role",
      "College / Degree",
      "Enrolled Date",
      "Status",
    ];
    const rows = filteredStudents.map((s, idx) => [
      idx + 1,
      s.enrollmentId || s.id || "",
      s.fullName || s.name || "",
      s.email || "",
      s.mobile || s.contactNumber || s.phone || "",
      s.jobRole || s.role || "",
      `${s.college || ""} (${s.degree || ""})`,
      s.enrolledDate || s.registrationDate || "",
      s.currentStatus || s.status || "",
    ]);
    exportToCsv("corporate-launchpad-enrollments", headers, rows);
    toast.success("Launchpad enrollments exported successfully");
  }, [filteredStudents]);

  if (isLoading) {
    return (
      <div className="flex min-h-90 items-center justify-center text-sm text-slate-500">
        Loading Corporate Launchpad enrollments...
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 pb-12 animate-in fade-in duration-300">
      {/* 2. Top 6 Metric Stat Cards */}
      <LaunchpadStats
        stats={stats}
        activeStatus={activeStatus}
        onSelectStatus={handleSelectStatus}
      />

      {/* 3. Quick Status Pill Tabs Row (sitting on page background above table card) */}
      <LaunchpadStatusTabs
        activeStatus={activeStatus}
        onSelectStatus={handleSelectStatus}
        stats={stats}
      />

      {/* 4. Main Table Card Container */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col">
        {/* Search & Filter Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-100">
          <LaunchpadToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            activeStatus={activeStatus}
            onSelectStatus={handleSelectStatus}
            selectedRole={selectedRole}
            onRoleChange={handleRoleChange}
            fromDate={fromDate}
            onFromDateChange={handleFromDateChange}
            toDate={toDate}
            onToDateChange={handleToDateChange}
            onClearFilters={handleClearFilters}
            onExport={handleExportCsv}
          />
        </div>

        {/* Student Enrollment Table */}
        <LaunchpadEnrollmentTable
          students={paginatedStudents}
          totalCount={filteredStudents.length}
          currentPage={currentPage}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          onViewStudent={handleViewStudent}
          sortConfig={sortConfig}
          onSort={handleSort}
        />
      </div>

      {/* 5. View Candidate Profile & Payment Management Modal */}
      <ViewProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        student={selectedStudent}
        onUpdateStudent={(updatedStudent) => {
          setAllStudents((prev) =>
            prev.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
          );
          setSelectedStudent(updatedStudent);
        }}
        onRefresh={() => { void fetchEnrollments(); }}
      />
    </div>
  );
}
