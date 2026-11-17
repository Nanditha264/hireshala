import { useState, useMemo, useCallback, useEffect } from "react";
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
import { exportToCsv } from "../../../components/admin/common";
import API from "../../../utils/api";
import { tokenStorage } from "../../../utils/helper/tokenStorage";

export default function ManagedHiring() {
  const [hrAccounts, setHrAccounts] = useState(() =>
    getStoredHrAccounts(INITIAL_HR_ACCOUNTS)
  );
  const [paidActivity] = useState(INITIAL_PAID_ACTIVITY);

  useEffect(() => {
    saveStoredHrAccounts(hrAccounts);
  }, [hrAccounts]);

  useEffect(() => {
    let isMounted = true;
    const fetchAccounts = async () => {
      try {
        const token = tokenStorage.getToken();
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        const res = await API.get("/admin/recruiter-management/managed-hr/accounts", { headers });
        if (isMounted && res.data?.success && Array.isArray(res.data?.data)) {
          setHrAccounts(res.data.data);
          saveStoredHrAccounts(res.data.data);
        }
      } catch (err) {
        console.warn("Backend managed-hr accounts fetch error, using stored accounts:", err.message);
      }
    };
    fetchAccounts();
    return () => {
      isMounted = false;
    };
  }, []);

  // View mode: 'list' (main dashboard) or 'create' (Create HR Account page, Screenshot 5)
  const [viewMode, setViewMode] = useState("list");

  // Modal states
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingHr, setEditingHr] = useState(null);

  const [isViewOpen, setIsViewOpen] = useState(false);
  const [viewingHr, setViewingHr] = useState(null);

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingHr, setDeletingHr] = useState(null);

  // KPI card metrics matching real live HR accounts data
  const kpiMetrics = useMemo(() => {
    const total = hrAccounts.length;
    const active = hrAccounts.filter((h) => h.status === "Active").length;
    const today = hrAccounts.reduce((acc, h) => acc + (Number(h.today) || 0), 0);
    const month = hrAccounts.reduce((acc, h) => acc + (Number(h.thisMonth) || 0), 0);
    const year = hrAccounts.reduce((acc, h) => acc + (Number(h.thisYear) || 0), 0);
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
  const handleSaveHr = useCallback(async (savedRecord) => {
    setHrAccounts((prev) => {
      const exists = prev.some(
        (h) => h.id === savedRecord.id || (savedRecord.recruiterId && h.recruiterId === savedRecord.recruiterId)
      );
      const next = exists
        ? prev.map((h) =>
            h.id === savedRecord.id || (savedRecord.recruiterId && h.recruiterId === savedRecord.recruiterId)
              ? savedRecord
              : h
          )
        : [savedRecord, ...prev];
      saveStoredHrAccounts(next);
      return next;
    });

    try {
      const token = tokenStorage.getToken();
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const targetId = savedRecord.recruiterId || (savedRecord.id && !savedRecord.id.startsWith("hr_") ? savedRecord.id : null);

      if (targetId) {
        const res = await API.put(`/admin/recruiter-management/managed-hr/accounts/${targetId}`, savedRecord, { headers });
        if (res.data?.success && res.data?.data) {
          setHrAccounts((prev) => {
            const next = prev.map((h) =>
              h.id === savedRecord.id || h.recruiterId === targetId ? res.data.data : h
            );
            saveStoredHrAccounts(next);
            return next;
          });
        }
      } else {
        const res = await API.post("/admin/recruiter-management/managed-hr/accounts", savedRecord, { headers });
        if (res.data?.success && res.data?.data) {
          setHrAccounts((prev) => {
            const next = [
              res.data.data,
              ...prev.filter((h) => h.id !== savedRecord.id && h.email !== savedRecord.email),
            ];
            saveStoredHrAccounts(next);
            return next;
          });
        }
      }
    } catch (err) {
      console.warn("Managed HR save API error (persisted locally):", err.message);
    }
  }, []);

  // Delete HR (supports single id or array of ids)
  const handleDeleteHr = useCallback(async (target) => {
    const idsToDelete = Array.isArray(target)
      ? target.map((item) => (typeof item === "object" ? item.recruiterId || item.id : item))
      : [typeof target === "object" ? target.recruiterId || target.id : target];

    setHrAccounts((prev) => {
      const next = prev.filter(
        (h) => !idsToDelete.includes(h.id) && !idsToDelete.includes(h.recruiterId)
      );
      saveStoredHrAccounts(next);
      return next;
    });

    try {
      const token = tokenStorage.getToken();
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      for (const id of idsToDelete) {
        if (id) {
          await API.delete(`/admin/recruiter-management/managed-hr/accounts/${id}`, { headers });
        }
      }
    } catch (err) {
      console.warn("Managed HR delete API error (persisted locally):", err.message);
    }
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
          h.hrId,
          h.name,
          h.email,
          h.mobile,
          h.status,
          h.today,
          h.thisMonth,
          h.thisYear,
          h.allTime,
          h.categories.join(", "),
        ]);

        exportToCsv(
          `hireshala_hr_accounts_${new Date().toISOString().slice(0, 10)}.csv`,
          headers,
          rows
        );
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
          a.txnId,
          a.studentName,
          a.jobRole,
          a.category,
          a.assignedHr,
          a.formattedPayment,
          a.dateTime,
          a.upiId,
          a.paymentMethod,
          a.interviewStatus || "Pending",
        ]);

        exportToCsv(
          `hireshala_paid_activity_${new Date().toISOString().slice(0, 10)}.csv`,
          headers,
          rows
        );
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
