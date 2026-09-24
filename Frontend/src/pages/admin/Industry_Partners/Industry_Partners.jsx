import React, { useState } from "react";
import toast from "react-hot-toast";
import StatsCards from "./components/StatsCards";
import CompanyTable from "./components/CompanyTable";
import AddCompanyModal from "./components/AddCompanyModal";
import ViewCompanyModal from "./components/ViewCompanyModal";
import { initialCompanies, initialStats } from "./data/mockCompanies";

export default function Industry_Partners() {
  const [companies, setCompanies] = useState(initialCompanies);
  const [stats, setStats] = useState(initialStats);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);

  // Recalculate stats while preserving base values (286, 204, 82, 146, 532, 378)
  const updateStats = (updatedCompanies) => {
    const baseTotal = 286;
    const baseVerified = 204;
    const basePending = 82;
    const baseHiring = 146;
    const baseRecruiters = 532;
    const baseJobs = 378;

    const addedCount = updatedCompanies.length - initialCompanies.length;
    const verifiedDiff =
      updatedCompanies.filter((c) => c.status.toLowerCase() === "verified").length -
      initialCompanies.filter((c) => c.status.toLowerCase() === "verified").length;
    const pendingDiff =
      updatedCompanies.filter((c) => c.status.toLowerCase() === "pending").length -
      initialCompanies.filter((c) => c.status.toLowerCase() === "pending").length;

    setStats((prevStats) =>
      prevStats.map((stat) => {
        if (stat.id === "total")
          return { ...stat, value: (baseTotal + addedCount).toString() };
        if (stat.id === "verified")
          return { ...stat, value: (baseVerified + verifiedDiff).toString() };
        if (stat.id === "pending")
          return { ...stat, value: (basePending + pendingDiff).toString() };
        if (stat.id === "hiring")
          return { ...stat, value: baseHiring.toString() };
        if (stat.id === "recruiters")
          return { ...stat, value: baseRecruiters.toString() };
        if (stat.id === "jobs")
          return { ...stat, value: baseJobs.toString() };
        return stat;
      })
    );
  };

  const handleAddCompany = (newCompanyData) => {
    const newId = companies.length ? Math.max(...companies.map((c) => c.id)) + 1 : 1;
    const newCompany = {
      id: newId,
      ...newCompanyData,
    };
    const updated = [newCompany, ...companies];
    setCompanies(updated);
    updateStats(updated);
    toast.success(`Partner company "${newCompanyData.name}" added successfully!`);
  };

  const handleImportFileClick = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = ".csv,.xlsx,.xls";
    fileInput.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        toast.success(`Companies successfully imported from "${file.name}"`);
      }
    };
    fileInput.click();
  };

  const handleSetStatus = (companyId, newStatus) => {
    const targetStatus = newStatus || (companies.find((c) => c.id === companyId)?.status === "Verified" ? "Pending" : "Verified");
    const updated = companies.map((c) => {
      if (c.id === companyId) {
        return { ...c, status: targetStatus };
      }
      return c;
    });

    setCompanies(updated);
    updateStats(updated);

    if (selectedCompany && selectedCompany.id === companyId) {
      setSelectedCompany((prev) => ({
        ...prev,
        status: targetStatus,
      }));
    }
  };

  const handleExportCSV = () => {
    if (!companies.length) {
      toast.error("No companies data available to export!");
      return;
    }

    const headers = [
      "S.No",
      "Company Name",
      "Website",
      "Industry",
      "Recruiters",
      "Active Jobs",
      "Applications",
      "Verification Status",
      "Last Activity",
    ];

    const rows = companies.map((c, index) => [
      index + 1,
      `"${c.name}"`,
      `"${c.website}"`,
      `"${c.industry}"`,
      c.recruiters,
      c.activeJobs,
      c.applications,
      `"${c.status}"`,
      `"${c.lastActivity}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `industry_partners_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("CSV file downloaded successfully!");
  };

  const handleOpenViewModal = (company) => {
    setSelectedCompany(company);
    setIsViewModalOpen(true);
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6 pb-12">
      {/* Title Header (Mobile View Only) */}
      <h1 className="font-['Inter'] font-bold text-[23px] leading-[32px] tracking-normal align-middle text-[#002068] block sm:hidden">
        Industry Partners Management
      </h1>

      {/* Top Metric Stats Cards */}
      <StatsCards stats={stats} />

      {/* Main Companies Table Panel */}
      <CompanyTable
        companies={companies}
        onOpenAddModal={() => setIsAddModalOpen(true)}
        onOpenImportModal={handleImportFileClick}
        onOpenViewModal={handleOpenViewModal}
        onExportCSV={handleExportCSV}
      />

      {/* Modals */}
      <AddCompanyModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddCompany={handleAddCompany}
      />

      <ViewCompanyModal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        company={selectedCompany}
        onSetStatus={handleSetStatus}
      />
    </div>
  );
}
