import React, { useState, useMemo } from "react";
import { INITIAL_COMPANIES } from "./data/mockCompanyLogos";
import CompanyLogoStatsCards from "./components/CompanyLogoStatsCards";
import CompanyLogoTable from "./components/CompanyLogoTable";
import AddEditCompanyModal from "./components/AddEditCompanyModal";
import DeleteConfirmModal from "./components/DeleteConfirmModal";

export default function CompanyLogoManagement() {
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recently");

  // Modals state
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingCompany, setDeletingCompany] = useState(null);

  // Stats calculation
  const totalCompanies = companies.length;
  const visibleCompanies = useMemo(
    () => companies.filter((c) => c.visible).length,
    [companies]
  );
  const hiddenCompanies = totalCompanies - visibleCompanies;

  // Filter & Sort
  const filteredCompanies = useMemo(() => {
    return companies
      .filter((company) => {
        // Search Filter
        const matchesSearch =
          company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          company.website.toLowerCase().includes(searchTerm.toLowerCase());

        // Visibility Filter
        const matchesVisibility =
          visibilityFilter === "all"
            ? true
            : visibilityFilter === "visible"
            ? company.visible
            : !company.visible;

        return matchesSearch && matchesVisibility;
      })
      .sort((a, b) => {
        if (sortBy === "name-asc") {
          return a.name.localeCompare(b.name);
        }
        if (sortBy === "name-desc") {
          return b.name.localeCompare(a.name);
        }
        if (sortBy === "visible-first") {
          return b.visible === a.visible ? 0 : b.visible ? 1 : -1;
        }
        // Recently added default
        return (b.id || "").localeCompare(a.id || "");
      });
  }, [companies, searchTerm, visibilityFilter, sortBy]);

  // Toggle Visibility
  const handleToggleVisibility = (id) => {
    setCompanies((prev) =>
      prev.map((c) => (c.id === id ? { ...c, visible: !c.visible } : c))
    );
  };

  // Add / Edit Save
  const handleSaveCompany = (companyData) => {
    if (editingCompany) {
      // Edit
      setCompanies((prev) =>
        prev.map((c) => (c.id === companyData.id ? { ...c, ...companyData } : c))
      );
    } else {
      // Add
      setCompanies((prev) => [companyData, ...prev]);
    }
    setEditingCompany(null);
  };

  // Open Edit
  const handleOpenEdit = (company) => {
    setEditingCompany(company);
    setIsAddEditModalOpen(true);
  };

  // Open Add
  const handleOpenAdd = () => {
    setEditingCompany(null);
    setIsAddEditModalOpen(true);
  };

  // Open Delete
  const handleOpenDelete = (company) => {
    setDeletingCompany(company);
    setIsDeleteModalOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = (id) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    setDeletingCompany(null);
  };

  return (
    <div className="w-full space-y-6 max-w-7xl mx-auto pb-10">
      {/* 3 STATS CARDS */}
      <CompanyLogoStatsCards
        totalCompanies={totalCompanies}
        visibleCompanies={visibleCompanies}
        hiddenCompanies={hiddenCompanies}
      />

      {/* TABLE SECTION */}
      <CompanyLogoTable
        companies={filteredCompanies}
        totalCount={totalCompanies}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        visibilityFilter={visibilityFilter}
        onVisibilityFilterChange={setVisibilityFilter}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        onToggleVisibility={handleToggleVisibility}
        onEdit={handleOpenEdit}
        onDelete={handleOpenDelete}
        onAddCompany={handleOpenAdd}
      />

      {/* ADD / EDIT MODAL */}
      <AddEditCompanyModal
        isOpen={isAddEditModalOpen}
        onClose={() => {
          setIsAddEditModalOpen(false);
          setEditingCompany(null);
        }}
        onSave={handleSaveCompany}
        company={editingCompany}
      />

      {/* DELETE CONFIRM MODAL */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingCompany(null);
        }}
        onConfirm={handleConfirmDelete}
        company={deletingCompany}
      />
    </div>
  );
}
