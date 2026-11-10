import React, { useState, useMemo, useCallback, useEffect } from "react";
import ManagedHiringHeader from "./components/ManagedHiringHeader";
import ManagedHiringKpiCards from "./components/ManagedHiringKpiCards";
import PerformanceAndLeaderboard from "./components/PerformanceAndLeaderboard";
import HrAccountListTable from "./components/HrAccountListTable";
import PaidActivityTable from "./components/PaidActivityTable";
import IndividualHrTracker from "./components/IndividualHrTracker";
import CreateHrAccountView from "./components/CreateHrAccountView";
import EditHrModal from "./components/EditHrModal";
import ViewHrModal from "./components/ViewHrModal";
import DeleteHrModal from "./components/DeleteHrModal";
import {
  INITIAL_HR_ACCOUNTS,
  INITIAL_PAID_ACTIVITY,
} from "./data/mockManagedHiringData";
import {
  getStoredHrAccounts,
  saveStoredHrAccounts,
} from "../../../utils/helper/managedHiringAccounts";

export default function ManagedHiring() {
  const [hrAccounts, setHrAccounts] = useState(() =>
    getStoredHrAccounts(INITIAL_HR_ACCOUNTS)
  );
  const [paidActivity, setPaidActivity] = useState(INITIAL_PAID_ACTIVITY);

  useEffect(() => {
    saveStoredHrAccounts(hrAccounts);
  }, [hrAccounts]);

  // View mode: 'list' (main dashboard) or 'create' (Create HR Account page, Screenshot 5)
  const [viewMode, setViewMode] = useState("list");

  // Top quick filter states
  const [timeFilter, setTimeFilter] = useState("This month");
  const [selectedCategory, setSelectedCategory] = useState("All job categories");
  const [selectedHr, setSelectedHr] = useState("All");

  // Modal states
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingHr, setEditingHr] = useState(null);

  const [isViewOpen, setIsViewOpen] = useState(false);
  const [viewingHr, setViewingHr] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingHr, setDeletingHr] = useState(null);

  // Computed KPIs dynamically based on top filters
  const computedStats = useMemo(() => {
    let filteredHrList = hrAccounts;
    if (selectedHr === "Active") {
      filteredHrList = hrAccounts.filter((h) => h.status === "Active");
    } else if (selectedHr === "Inactive") {
      filteredHrList = hrAccounts.filter((h) => h.status === "Inactive");
    } else if (selectedHr !== "All") {
      filteredHrList = hrAccounts.filter((h) => h.name === selectedHr);
    }
    if (selectedCategory !== "All job categories") {
      filteredHrList = filteredHrList.filter((h) =>
        h.categories?.includes(selectedCategory)
      );
    }

    const totalCount = filteredHrList.length;
    const activeCount = filteredHrList.filter((h) => h.status === "Active").length;

    // Time-based calculations
    let appsCount = 14;
    let totalAmt = 4186;
    let timeLabel = "This month";

    if (timeFilter === "Today") {
      appsCount = filteredHrList.reduce((acc, h) => acc + (h.today || 0), 0) || 4;
      totalAmt = appsCount * 299;
      timeLabel = "Today";
    } else if (timeFilter === "This month") {
      appsCount = 14;
      if (selectedCategory === "Internships" || selectedCategory === "Fresher jobs") appsCount = 5;
      else if (selectedCategory === "Experienced jobs") appsCount = 4;
      else if (selectedHr !== "All") {
        const found = hrAccounts.find((h) => h.name === selectedHr);
        appsCount = found ? found.paidApplicationsThisMonth : 3;
      }
      totalAmt = appsCount * 299;
      timeLabel = "This month";
    } else if (timeFilter === "This year") {
      appsCount = 186;
      if (selectedHr !== "All") appsCount = 38;
      totalAmt = appsCount * 299;
      timeLabel = "This year";
    } else if (timeFilter === "All time") {
      appsCount = 342;
      if (selectedHr !== "All") appsCount = 76;
      totalAmt = appsCount * 299;
      timeLabel = "All time";
    }

    return {
      totalHr: totalCount,
      activeHr: activeCount,
      paidApplications: appsCount,
      paymentAmount: `₹${totalAmt.toLocaleString()}`,
      paidAppsSubtext: `${timeLabel} · ₹${totalAmt.toLocaleString()} collected`,
      amountSubtext: "₹299 per paid application",
    };
  }, [hrAccounts, timeFilter, selectedCategory, selectedHr]);

  // KPI card metrics matching screenshot reference (Total HR, Active HR, Today, This Month, This Year)
  const kpiMetrics = useMemo(() => {
    const total = hrAccounts.length || 4;
    const active = hrAccounts.filter((h) => h.status === "Active").length || 4;
    const today = hrAccounts.reduce((acc, h) => acc + (h.today || 0), 0) || 42;
    const month = hrAccounts.reduce((acc, h) => acc + (h.thisMonth || 0), 0) || 684;
    const year = hrAccounts.reduce((acc, h) => acc + (h.thisYear || 0), 0) || 4812;
    const monthAmount = (month * 299).toLocaleString("en-IN");
    const yearAmount = (year * 299).toLocaleString("en-IN");

    return {
      totalHr: total,
      activeHr: active,
      paidApplicationsToday: today,
      paidApplicationsMonth: month,
      paidApplicationsYear: year,
      monthCollected: `₹${monthAmount}`,
      yearCollected: `₹${yearAmount}`,
    };
  }, [hrAccounts]);

  // Reset top filters cleanly
  const handleResetTopFilters = useCallback(() => {
    setTimeFilter("This month");
    setSelectedCategory("All job categories");
    setSelectedHr("All");
  }, []);

  // Open Create HR Account Page (Screenshot 5)
  const handleOpenAdd = useCallback(() => {
    setViewMode("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Back to main list from Create HR Account Page
  const handleBackToList = useCallback(() => {
    setViewMode("list");
  }, []);

  // Open Edit modal (Screenshot 4)
  const handleOpenEdit = useCallback((hr) => {
    setEditingHr(hr);
    setIsEditOpen(true);
  }, []);

  // Open View modal
  const handleOpenView = useCallback((hr) => {
    setViewingHr(hr);
    setIsViewOpen(true);
  }, []);

  // Open Delete modal
  const handleOpenDelete = useCallback((hr) => {
    setDeletingHr(hr);
    setIsDeleteOpen(true);
  }, []);

  // Save (Create or Update) HR
  const handleSaveHr = useCallback((savedRecord) => {
    setHrAccounts((prev) => {
      const exists = prev.some((h) => h.id === savedRecord.id);
      const next = exists
        ? prev.map((h) => (h.id === savedRecord.id ? savedRecord : h))
        : [savedRecord, ...prev];
      saveStoredHrAccounts(next);
      return next;
    });
  }, []);

  // Delete HR (supports single id or array of ids)
  const handleDeleteHr = useCallback((target) => {
    const idsToDelete = Array.isArray(target)
      ? target.map((item) => (typeof item === "object" ? item.id : item))
      : [typeof target === "object" ? target.id : target];

    setHrAccounts((prev) => {
      const next = prev.filter((h) => !idsToDelete.includes(h.id));
      saveStoredHrAccounts(next);
      return next;
    });
  }, []);

  // Export HR Accounts list as CSV
  const handleExportHrData = useCallback(
    (dataToExport = hrAccounts) => {
      try {
        const headers = [
          "HR ID",
          "Name",
          "Email",
          "Mobile",
          "Status",
          "Today",
          "This Month",
          "This Year",
          "All Time",
          "Categories",
        ];

        const rows = dataToExport.map((h) => [
          `"${h.hrId}"`,
          `"${h.name}"`,
          `"${h.email}"`,
          `"${h.mobile}"`,
          `"${h.status}"`,
          h.today,
          h.thisMonth,
          h.thisYear,
          h.allTime,
          `"${h.categories.join(", ")}"`,
        ]);

        const csvContent =
          "data:text/csv;charset=utf-8," +
          [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute(
          "download",
          `hireshala_hr_accounts_${new Date().toISOString().slice(0, 10)}.csv`
        );
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.error("Export HR error:", err);
      }
    },
    [hrAccounts]
  );

  // Export Paid Activity as CSV
  const handleExportPaidActivity = useCallback(
    (dataToExport = paidActivity) => {
      try {
        const headers = [
          "S.No",
          "Transaction ID",
          "Student Name",
          "Job/Role",
          "Category",
          "Assigned HR",
          "Payment",
          "Date & Time",
          "UPI ID",
          "Payment Method",
          "Interview Status",
        ];

        const rows = dataToExport.map((a) => [
          a.sNo,
          `"${a.txnId}"`,
          `"${a.studentName}"`,
          `"${a.jobRole}"`,
          `"${a.category}"`,
          `"${a.assignedHr}"`,
          `"${a.formattedPayment}"`,
          `"${a.dateTime}"`,
          `"${a.upiId}"`,
          `"${a.paymentMethod}"`,
          `"${a.interviewStatus || "Pending"}"`,
        ]);

        const csvContent =
          "data:text/csv;charset=utf-8," +
          [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute(
          "download",
          `hireshala_paid_activity_${new Date().toISOString().slice(0, 10)}.csv`
        );
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.error("Export Activity error:", err);
      }
    },
    [paidActivity]
  );

  if (viewMode === "create") {
    return (
      <CreateHrAccountView
        onBack={handleBackToList}
        onCreateHr={handleSaveHr}
      />
    );
  }

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      {/* 1. Page Header */}
      <ManagedHiringHeader
        onAddHr={handleOpenAdd}
        onExport={() => handleExportHrData()}
      />




      {/* 3. Top KPI Stat Cards (Total HR, Active HR, Today, This Month, This Year) */}
      <ManagedHiringKpiCards
        totalHr={kpiMetrics.totalHr}
        activeHr={kpiMetrics.activeHr}
        paidApplicationsToday={kpiMetrics.paidApplicationsToday}
        paidApplicationsMonth={kpiMetrics.paidApplicationsMonth}
        paidApplicationsYear={kpiMetrics.paidApplicationsYear}
        monthCollected={kpiMetrics.monthCollected}
        yearCollected={kpiMetrics.yearCollected}
      />

      {/* 4. Performance by Category & Rankings / Leaderboard (Exact Image 3 & 4) */}
      <PerformanceAndLeaderboard
        hrAccounts={hrAccounts}
        paidActivity={paidActivity}
      />

      {/* 5. HR Account List Table (Exact Image 2) */}
      <HrAccountListTable
        hrAccounts={hrAccounts}
        onView={handleOpenView}
        onEdit={handleOpenEdit}
        onDelete={handleOpenDelete}
        onExport={handleExportHrData}
      />

      {/* 6. Paid Application Activity Table (Exact Image 5) */}
      <PaidActivityTable
        paidActivity={paidActivity}
        hrAccounts={hrAccounts}
        onExport={handleExportPaidActivity}
      />

      {/* 7. Individual HR Tracker (Bottom Section) */}
      <IndividualHrTracker hrAccounts={hrAccounts} />

      {/* Modals */}
      <EditHrModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveHr}
        onDelete={handleOpenDelete}
        hr={editingHr}
      />

      <ViewHrModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        onDelete={handleOpenDelete}
        hr={viewingHr}
      />

      <DeleteHrModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteHr}
        hr={deletingHr}
      />
    </div>
  );
}
