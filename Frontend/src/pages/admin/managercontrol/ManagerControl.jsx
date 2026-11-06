import React, { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { Plus, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";

import {
  INITIAL_MANAGERS,
  INITIAL_HR_ACCOUNTS,
} from "./data/managerControlData";
import ManagerStatsCards from "./components/ManagerStatsCards";
import ManagerAccountsTable from "./components/ManagerAccountsTable";
import HrAccountsTable from "./components/HrAccountsTable";
import AddManagerModal from "./components/AddManagerModal";
import EditManagerModal from "./components/EditManagerModal";
import ViewManagerModal from "./components/ViewManagerModal";
import AssignManagerModal from "./components/AssignManagerModal";
import RemoveAssignmentModal from "./components/RemoveAssignmentModal";
import ViewHrModal from "./components/ViewHrModal";

/**
 * Manager Control Page for Admin Portal
 * Direct pixel-accurate replica of the Manager Accounts & HR Accounts control center
 */
export default function ManagerControl() {
  const [managers, setManagers] = useState(INITIAL_MANAGERS);
  const [hrAccounts, setHrAccounts] = useState(INITIAL_HR_ACCOUNTS);

  // Modals state
  const [isAddManagerOpen, setIsAddManagerOpen] = useState(false);
  const [editingManager, setEditingManager] = useState(null);
  const [viewingManager, setViewingManager] = useState(null);
  const [assigningHr, setAssigningHr] = useState(null);
  const [removingHr, setRemovingHr] = useState(null);
  const [viewingHr, setViewingHr] = useState(null);

  // Dynamic KPI Counts
  const stats = useMemo(() => {
    const totalManagers = managers.length;
    const activeManagers = managers.filter((m) => m.status === "Active").length;
    const assignedHrs = hrAccounts.filter((h) => Boolean(h.assignedManagerId)).length;
    const unassignedHrs = hrAccounts.filter((h) => !h.assignedManagerId).length;

    return {
      totalManagers,
      activeManagers,
      assignedHrs,
      unassignedHrs,
    };
  }, [managers, hrAccounts]);

  // Handler: Add new manager
  const handleAddManager = useCallback((newMgrData) => {
    const nextNum = managers.length + 1;
    const nextId = `HSMG-${String(nextNum).padStart(3, "0")}`;
    const newManager = {
      ...newMgrData,
      id: nextId,
    };
    setManagers((prev) => [newManager, ...prev]);
    toast.success(`Manager account ${newManager.name} (${nextId}) created successfully!`);
  }, [managers.length]);

  // Handler: Update manager
  const handleUpdateManager = useCallback((updatedMgr) => {
    setManagers((prev) =>
      prev.map((m) => (m.id === updatedMgr.id ? updatedMgr : m))
    );
    // Also sync manager name in HR accounts if name changed
    setHrAccounts((prev) =>
      prev.map((h) =>
        h.assignedManagerId === updatedMgr.id
          ? { ...h, assignedManagerName: updatedMgr.name }
          : h
      )
    );
    toast.success(`Manager ${updatedMgr.name} updated successfully!`);
  }, []);

  // Handler: Block/Unblock manager
  const handleBlockManager = useCallback((mgr) => {
    const newStatus = mgr.status === "Active" ? "Inactive" : "Active";
    setManagers((prev) =>
      prev.map((m) => (m.id === mgr.id ? { ...m, status: newStatus } : m))
    );
    setViewingManager((prev) =>
      prev && prev.id === mgr.id ? { ...prev, status: newStatus } : prev
    );
    toast.success(`Manager ${mgr.name} marked as ${newStatus}!`);
  }, []);

  // Handler: Delete manager
  const handleDeleteManager = useCallback((mgr) => {
    // Unassign all HRs under this manager
    setHrAccounts((prev) =>
      prev.map((h) =>
        h.assignedManagerId === mgr.id
          ? { ...h, assignedManagerId: null, assignedManagerName: null }
          : h
      )
    );
    setManagers((prev) => prev.filter((m) => m.id !== mgr.id));
    setViewingManager(null);
    toast.success(`Manager account ${mgr.name} deleted.`);
  }, []);

  // Handler: Assign or Change Manager
  const handleSaveAssignment = useCallback((hrId, managerId, managerName) => {
    setHrAccounts((prev) =>
      prev.map((h) =>
        h.id === hrId
          ? {
              ...h,
              assignedManagerId: managerId,
              assignedManagerName: managerName,
            }
          : h
      )
    );
    toast.success(`Assigned ${managerName} as manager for this HR account!`);
  }, []);

  // Handler: Remove Manager Assignment (moves HR to Unassigned)
  const handleConfirmRemoveAssignment = useCallback((hrAccount) => {
    const previousManager = hrAccount.assignedManagerName || "manager";
    setHrAccounts((prev) =>
      prev.map((h) =>
        h.id === hrAccount.id
          ? {
              ...h,
              assignedManagerId: null,
              assignedManagerName: null,
            }
          : h
      )
    );
    toast.success(`Removed ${hrAccount.name} from ${previousManager}. Now unassigned.`);
  }, []);

  return (
    <div className="w-full space-y-6 sm:space-y-8 pb-12 font-['Inter',sans-serif]">
      {/* 1. TOP HEADER & ADD MANAGER ACTION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Manager Accounts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage manager accounts, oversee HR assignments, and configure team permissions.
          </p>
        </div>
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <Link
            to="/admin/hr-manager"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm shadow-xs transition-all active:scale-95"
          >
            <ExternalLink size={15} className="text-slate-500" />
            <span>HR Manager</span>
          </Link>
          <button
            type="button"
            onClick={() => setIsAddManagerOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            <Plus size={16} />
            <span>Add Manager Account</span>
          </button>
        </div>
      </div>

      {/* 2. 4 TOP KPI CARDS */}
      <ManagerStatsCards
        totalManagers={stats.totalManagers}
        activeManagers={stats.activeManagers}
        assignedHrs={stats.assignedHrs}
        unassignedHrs={stats.unassignedHrs}
      />

      {/* 3. MANAGER ACCOUNTS TABLE */}
      <ManagerAccountsTable
        managers={managers}
        hrAccounts={hrAccounts}
        onViewManager={(mgr) => setViewingManager(mgr)}
        onEditManager={(mgr) => setEditingManager(mgr)}
      />

      {/* 4. HR ACCOUNTS SECTION */}
      <HrAccountsTable
        hrAccounts={hrAccounts}
        managers={managers}
        onViewHr={(hr) => setViewingHr(hr)}
        onChangeManager={(hr) => setAssigningHr(hr)}
        onAssignManager={(hr) => setAssigningHr(hr)}
        onRemoveAssignment={(hr) => setRemovingHr(hr)}
      />

      {/* 5. MODALS MATCHING SCREENSHOTS */}
      {/* Modal 1: Add Manager */}
      <AddManagerModal
        isOpen={isAddManagerOpen}
        onClose={() => setIsAddManagerOpen(false)}
        onAddManager={handleAddManager}
      />

      {/* Modal 2: Edit Manager Account (Screenshot 2) */}
      <EditManagerModal
        isOpen={Boolean(editingManager)}
        manager={editingManager}
        onClose={() => setEditingManager(null)}
        onUpdateManager={handleUpdateManager}
      />

      {/* Modal 3: Manager Account Details (Screenshot 1) */}
      <ViewManagerModal
        isOpen={Boolean(viewingManager)}
        manager={viewingManager}
        hrAccounts={hrAccounts}
        onClose={() => setViewingManager(null)}
        onEditManager={(mgr) => setEditingManager(mgr)}
        onBlockManager={handleBlockManager}
        onDeleteManager={handleDeleteManager}
        onViewHr={(hr) => {
          setViewingManager(null);
          setViewingHr(hr);
        }}
      />

      {/* Modal 4: Manage HR Assignment (Screenshot 5) */}
      <AssignManagerModal
        isOpen={Boolean(assigningHr)}
        hrAccount={assigningHr}
        managers={managers}
        onClose={() => setAssigningHr(null)}
        onSaveAssignment={handleSaveAssignment}
      />

      {/* Modal 5: Remove Manager Assignment (Screenshot 4) */}
      <RemoveAssignmentModal
        isOpen={Boolean(removingHr)}
        hrAccount={removingHr}
        onClose={() => setRemovingHr(null)}
        onConfirmRemove={handleConfirmRemoveAssignment}
      />

      {/* Modal 6: Recruiter Details (Screenshot 3) */}
      <ViewHrModal
        isOpen={Boolean(viewingHr)}
        hrAccount={viewingHr}
        onClose={() => setViewingHr(null)}
        onManageAssignment={(hr) => setAssigningHr(hr)}
      />
    </div>
  );
}
