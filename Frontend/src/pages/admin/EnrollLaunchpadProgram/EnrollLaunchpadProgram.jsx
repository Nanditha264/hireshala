import React, { useState, useMemo, useCallback } from "react";
import { Rocket, Calendar, X, User, Phone, Mail, GraduationCap, Briefcase, CreditCard, CheckCircle2 } from "lucide-react";
import LaunchpadStats from "./components/LaunchpadStats";
import LaunchpadToolbar, { LaunchpadStatusTabs } from "./components/LaunchpadToolbar";
import LaunchpadEnrollmentTable, { StatusBadge } from "./components/LaunchpadEnrollmentTable";
import {
  LAUNCHPAD_STATS,
  generateFullLaunchpadData,
} from "./data/launchpadEnrollmentsData";

export default function EnrollLaunchpadProgram() {
  // All 248 students generated with exact top 10 matching screenshot
  const [allStudents, setAllStudents] = useState(() => generateFullLaunchpadData());
  const [activeStatus, setActiveStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: "sNo", direction: "asc" });

  // Detail Modal state
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      else if (s.currentStatus === "Not Approved" || s.currentStatus === "Approved") counts.approved += 1;
      else if (s.currentStatus === "Approved/Payment Due" || s.currentStatus === "Payment Due") counts.paymentDue += 1;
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
          return s.currentStatus === "Approved/Payment Due" || s.currentStatus === "Payment Due";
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
  }, [allStudents, activeStatus, selectedRole, searchQuery, fromDate, toDate, sortConfig]);

  // Paginated chunk
  const [pageSize, setPageSize] = useState(10);
  const paginatedStudents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredStudents.slice(start, start + pageSize);
  }, [filteredStudents, currentPage, pageSize]);

  // Open Details Modal
  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  // Update Status from modal
  const handleUpdateStatus = (studentId, newStatus) => {
    setAllStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, currentStatus: newStatus } : s))
    );
    if (selectedStudent && selectedStudent.id === studentId) {
      setSelectedStudent((prev) => ({ ...prev, currentStatus: newStatus }));
    }
  };

  return (
    <div className="w-full space-y-6 pb-12 font-['Inter'] animate-in fade-in duration-300">
      {/* 1. Page Header matching reference screenshot */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {/* Rocket Icon Box */}
          <div className="w-12 h-12 rounded-2xl bg-[#EBF2FE] flex items-center justify-center text-[#0A58D0] shrink-0 shadow-2xs">
            <Rocket className="w-6 h-6 -rotate-45" strokeWidth={2.2} />
          </div>

          <div>

            <p className="text-xs sm:text-[13px] text-slate-500 font-normal mt-0.5">
              Manage student registrations, approvals, payments and placements — all in one place.
            </p>
          </div>
        </div>

        {/* Right Widget: Last updated */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto bg-white/70 sm:bg-transparent px-3 py-1.5 sm:p-0 rounded-xl border sm:border-0 border-slate-200">
          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] text-slate-400 font-normal uppercase tracking-wider">
              Last updated
            </span>
            <span className="text-xs font-normal text-slate-500">
              15 Apr 2025, 10:30 AM
            </span>
          </div>
        </div>
      </div>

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
            selectedRole={selectedRole}
            onRoleChange={handleRoleChange}
            fromDate={fromDate}
            onFromDateChange={handleFromDateChange}
            toDate={toDate}
            onToDateChange={handleToDateChange}
            onClearFilters={handleClearFilters}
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

      {/* 5. Student Detail / Update Status Modal */}
      {isModalOpen && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Card */}
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 p-6 sm:p-7 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm ${selectedStudent.avatarColor?.bg || "bg-blue-100"
                    } ${selectedStudent.avatarColor?.text || "text-blue-700"}`}
                >
                  {selectedStudent.avatar}
                </div>
                <div>
                  <h3 className="text-base font-medium text-slate-800">
                    {selectedStudent.name}
                  </h3>
                  <p className="text-xs text-slate-400 font-normal">
                    {selectedStudent.uniqueId}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full border border-slate-200 text-slate-400 hover:text-slate-600 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="py-4 space-y-4 overflow-y-auto flex-1">
              <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Current Status:</span>
                  <StatusBadge status={selectedStudent.currentStatus} />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Email:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.email}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Phone:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.phone}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Job Role:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.jobRole}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">College / University:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.college || "IIT Delhi"}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Degree:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.degree || "B.Tech"}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Registration Date:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.registrationDate}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Approved Date:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.approvedDate || "—"}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-normal">Payment Complete Date:</span>
                  <span className="font-normal text-slate-600">{selectedStudent.paymentCompleteDate || "—"}</span>
                </div>
              </div>

              {/* Payment Details Box */}
              <div className="bg-blue-50/60 rounded-xl p-4 border border-blue-100/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                  <span>Payment Breakdown</span>
                  <span className="text-[#0A58D0]">{selectedStudent.paidAmount} / {selectedStudent.totalAmount}</span>
                </div>
                <div className="w-full bg-blue-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-[#0A58D0] h-2 rounded-full transition-all duration-500"
                    style={{
                      width: selectedStudent.currentStatus === "Payment Completed" || selectedStudent.currentStatus === "Onboarded" ? "100%" : "25%",
                    }}
                  />
                </div>
              </div>

              {/* Update Status Actions */}
              <div className="pt-2">
                <label className="text-xs font-normal text-slate-500 block mb-2">
                  Change Student Status:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    "Rejected",
                    "Not Approved",
                    "Approved/Payment Due",
                    "Payment Completed",
                    "Onboarded",
                  ].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleUpdateStatus(selectedStudent.id, st)}
                      className={`px-2.5 py-2 rounded-xl text-xs font-normal transition-all border cursor-pointer ${selectedStudent.currentStatus === st
                          ? "bg-[#0A58D0] text-white border-[#0A58D0] shadow-2xs"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                        }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-normal text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
