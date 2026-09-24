import React, { useState } from "react";
import StatsCards from "./components/StatsCards";
import EnrollmentTable from "./components/EnrollmentTable";
import ViewProfileModal from "./components/ViewProfileModal";
import { initialEnrollments, initialStats } from "./data/mockEnrollments";

export default function EnrollLaunchpadProgram() {
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [stats, setStats] = useState(initialStats);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);

  // Recalculate stats dynamically
  const updateStats = (updatedList) => {
    const baseTotal = 128;
    const baseCompanies = 20;
    const baseOngoing = 59;
    const baseCompleted = 56;
    const basePending = 14;

    const completedCount = updatedList.filter((e) => e.status === "Completed").length;
    const pendingCount = updatedList.filter((e) => e.status === "Pending").length;
    const ongoingCount = updatedList.filter(
      (e) => e.status === "Running" || e.status === "Running Internship"
    ).length;

    const initialCompleted = initialEnrollments.filter((e) => e.status === "Completed").length;
    const initialPending = initialEnrollments.filter((e) => e.status === "Pending").length;
    const initialOngoing = initialEnrollments.filter(
      (e) => e.status === "Running" || e.status === "Running Internship"
    ).length;

    setStats((prevStats) =>
      prevStats.map((stat) => {
        if (stat.id === "candidate")
          return { ...stat, value: (baseTotal + (updatedList.length - initialEnrollments.length)).toString() };
        if (stat.id === "companies")
          return { ...stat, value: baseCompanies.toString() };
        if (stat.id === "ongoing")
          return { ...stat, value: (baseOngoing + (ongoingCount - initialOngoing)).toString() };
        if (stat.id === "completed")
          return { ...stat, value: (baseCompleted + (completedCount - initialCompleted)).toString() };
        if (stat.id === "pending")
          return { ...stat, value: (basePending + (pendingCount - initialPending)).toString() };
        return stat;
      })
    );
  };

  const handleOpenViewProfile = (enrollment) => {
    setSelectedEnrollment(enrollment);
    setIsModalOpen(true);
  };

  const handleUpdateStatus = (id, newStatus) => {
    const updated = enrollments.map((item) => {
      if (item.id === id) {
        return { ...item, status: newStatus };
      }
      return item;
    });

    setEnrollments(updated);
    updateStats(updated);

    if (selectedEnrollment && selectedEnrollment.id === id) {
      setSelectedEnrollment((prev) => ({ ...prev, status: newStatus }));
    }
  };

  const handleExportCSV = () => {
    if (!enrollments.length) return;

    const headers = [
      "S.No",
      "Name",
      "Email",
      "Phone",
      "Status",
      "Time Cycle",
      "Applied Date",
    ];

    const rows = enrollments.map((e, idx) => [
      idx + 1,
      `"${e.name}"`,
      `"${e.email}"`,
      `"${e.phone}"`,
      `"${e.status}"`,
      `"${e.timeCycle || ""}"`,
      `"${e.appliedDate || ""}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `enroll_corporate_launchpad_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Title Header (Mobile View Only matching Figma mobile spec) */}
      <h1 className="font-['Inter'] font-bold text-[22px] sm:text-[24px] text-[#002068] block md:hidden">
        Enroll-Corporate Launchpad Program
      </h1>

      {/* Top 5 Metric Stats Cards */}
      <StatsCards stats={stats} />

      {/* Main Enrollment Table */}
      <EnrollmentTable
        enrollments={enrollments}
        onOpenViewProfile={handleOpenViewProfile}
        onExportCSV={handleExportCSV}
      />

      {/* Profile Detail Modal */}
      <ViewProfileModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        enrollment={selectedEnrollment}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
