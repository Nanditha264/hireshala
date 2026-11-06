import React, { useState, useMemo } from "react";
import { INITIAL_COMPANIES } from "./data/mockCompanyLogos";
import {
  INITIAL_COMPANY_DIRECTORY,
  INITIAL_NOT_LISTED_COMPANIES,
} from "./data/mockCompanyDirectoryData";
import CompanyLogoTabs from "./components/CompanyLogoTabs";
import CompanyLogoStatsCards from "./components/CompanyLogoStatsCards";
import CompanyLogoTable from "./components/CompanyLogoTable";
import AddEditCompanyModal from "./components/AddEditCompanyModal";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import CompanyDirectoryListTable from "./components/CompanyDirectoryListTable";
import NotListedCompaniesTable from "./components/NotListedCompaniesTable";
import CompanyDetailsViewModal from "./components/CompanyDetailsViewModal";
import AddDirectoryCompanyModal from "./components/AddDirectoryCompanyModal";

export default function CompanyLogoManagement() {
  // Navigation tab: "website-logo" | "company-list" | "not-list"
  const [activeTab, setActiveTab] = useState("website-logo");

  // Website Logo tab state
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recently");

  // Modals state for Website Logo
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingCompany, setDeletingCompany] = useState(null);

  // Company Directory List & Not Listed state
  const [directoryCompanies, setDirectoryCompanies] = useState(
    INITIAL_COMPANY_DIRECTORY
  );
  const [notListedCompanies, setNotListedCompanies] = useState(
    INITIAL_NOT_LISTED_COMPANIES
  );

  // Directory Search, Filter & Add Modal state
  const [dirSearchTerm, setDirSearchTerm] = useState("");
  const [dirCompanyTypeFilter, setDirCompanyTypeFilter] = useState("all");
  const [isAddDirectoryModalOpen, setIsAddDirectoryModalOpen] = useState(false);

  // Common View Details modal state
  const [viewingCompany, setViewingCompany] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  // Stats calculation for Website Logo
  const totalCompanies = companies.length;
  const visibleCompanies = useMemo(
    () => companies.filter((c) => c.visible).length,
    [companies]
  );
  const hiddenCompanies = totalCompanies - visibleCompanies;

  // Filter & Sort for Website Logo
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
        return (b.id || "").localeCompare(a.id || "");
      });
  }, [companies, searchTerm, visibilityFilter, sortBy]);

  // Toggle Visibility (Website Logo)
  const handleToggleVisibility = (id) => {
    setCompanies((prev) =>
      prev.map((c) => (c.id === id ? { ...c, visible: !c.visible } : c))
    );
  };

  // Add / Edit Save (Website Logo)
  const handleSaveCompany = (companyData) => {
    if (editingCompany) {
      setCompanies((prev) =>
        prev.map((c) => (c.id === companyData.id ? { ...c, ...companyData } : c))
      );
    } else {
      setCompanies((prev) => [companyData, ...prev]);
    }
    setEditingCompany(null);
  };

  // Open Edit (Website Logo)
  const handleOpenEdit = (company) => {
    setEditingCompany(company);
    setIsAddEditModalOpen(true);
  };

  // Open Add (Website Logo)
  const handleOpenAdd = () => {
    setEditingCompany(null);
    setIsAddEditModalOpen(true);
  };

  // Open Delete (Website Logo)
  const handleOpenDelete = (company) => {
    setDeletingCompany(company);
    setIsDeleteModalOpen(true);
  };

  // Confirm Delete (Website Logo)
  const handleConfirmDelete = (id) => {
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    setDeletingCompany(null);
  };

  // Handlers for Not Listed Companies
  const [isModalFromNotListed, setIsModalFromNotListed] = useState(false);
  const [selectedNotListedForAdd, setSelectedNotListedForAdd] = useState(null);
  const [editingDirectoryCompany, setEditingDirectoryCompany] = useState(null);

  const handleDeleteNotListed = (company) => {
    setNotListedCompanies((prev) => prev.filter((item) => item.id !== company.id));
  };

  // Open modal when "Add to List" is clicked in Not Listed table (opens Add Directory modal prefilled)
  const handleOpenAddToListModal = (company) => {
    setEditingDirectoryCompany(null);
    setSelectedNotListedForAdd(company);
    setIsAddDirectoryModalOpen(true);
  };

  // Open modal when "View" is clicked in Not Listed table
  const handleOpenViewNotListedModal = (company) => {
    setViewingCompany(company);
    setIsModalFromNotListed(true);
    setIsViewModalOpen(true);
  };

  // Open modal when "View" is clicked in Directory table
  const handleOpenViewDirectoryModal = (company) => {
    setViewingCompany(company);
    setIsModalFromNotListed(false);
    setIsViewModalOpen(true);
  };

  // Open Edit from View modal in Directory table (opens AddDirectoryCompanyModal prefilled to edit)
  const handleOpenEditDirectoryModal = (company) => {
    setIsViewModalOpen(false);
    setViewingCompany(null);
    setSelectedNotListedForAdd(null);
    setEditingDirectoryCompany(company);
    setIsAddDirectoryModalOpen(true);
  };

  // Confirm adding to directory list with uploaded icon and updated details
  const handleConfirmAddToList = (companyData) => {
    // 1. Remove from Not Listed
    setNotListedCompanies((prev) =>
      prev.filter((item) => item.id !== companyData.id)
    );

    // 2. Add to Directory List
    const newDirectoryItem = {
      id: `dir-${Date.now()}`,
      sNo: directoryCompanies.length + 1,
      companyName: companyData.companyName,
      companyIcon: companyData.companyIcon || null,
      companyWebsite: companyData.website || companyData.companyWebsite,
      companyType: companyData.companyType || "Enterprise",
      totalRecruiters: companyData.totalRecruiters || 1,
      totalPost: companyData.totalPost || 1,
      totalSelections: companyData.totalSelections || 0,
      location: companyData.location || "",
      contactEmail: companyData.workEmail || companyData.contactEmail || "",
    };

    setDirectoryCompanies((prev) => [newDirectoryItem, ...prev]);
    setIsViewModalOpen(false);
    setViewingCompany(null);
    setIsModalFromNotListed(false);
  };

  // Delete company from inside the modal
  const handleDeleteFromModal = (companyData) => {
    setNotListedCompanies((prev) =>
      prev.filter((item) => item.id !== companyData.id)
    );
    setDirectoryCompanies((prev) =>
      prev.filter((item) => item.id !== companyData.id)
    );
    setIsViewModalOpen(false);
    setViewingCompany(null);
    setIsModalFromNotListed(false);
  };

  // Save edits made to pending company
  const handleSaveNotListedCompany = (companyData) => {
    setNotListedCompanies((prev) =>
      prev.map((item) =>
        item.id === companyData.id ? { ...item, ...companyData } : item
      )
    );
    setViewingCompany(companyData);
  };

  // Filtered Company Directory List
  const filteredDirectoryCompanies = useMemo(() => {
    return directoryCompanies.filter((company) => {
      // Search Filter
      if (dirSearchTerm.trim()) {
        const q = dirSearchTerm.toLowerCase().trim();
        const matchName = company.companyName?.toLowerCase().includes(q);
        const matchWebsite = company.companyWebsite?.toLowerCase().includes(q);
        const matchLocation = company.location?.toLowerCase().includes(q);
        const matchIndustry = company.industry?.toLowerCase().includes(q);
        if (!matchName && !matchWebsite && !matchLocation && !matchIndustry) {
          return false;
        }
      }

      // Company Type Filter
      if (
        dirCompanyTypeFilter !== "all" &&
        company.companyType?.toLowerCase() !== dirCompanyTypeFilter.toLowerCase()
      ) {
        return false;
      }

      return true;
    });
  }, [directoryCompanies, dirSearchTerm, dirCompanyTypeFilter]);

  // Handler to Add New Company to Directory, Edit existing, or Add from Not Listed
  const handleSaveDirectoryCompany = (newCompany) => {
    // 1. If editing existing directory company
    if (editingDirectoryCompany) {
      setDirectoryCompanies((prev) =>
        prev.map((item) =>
          item.id === editingDirectoryCompany.id
            ? {
                ...item,
                ...newCompany,
                id: item.id,
                totalRecruiters:
                  item.totalRecruiters ?? newCompany.totalRecruiters ?? 1,
                totalPost: item.totalPost ?? newCompany.totalPost ?? 1,
                totalSelections:
                  item.totalSelections ?? newCompany.totalSelections ?? 0,
              }
            : item
        )
      );
      setEditingDirectoryCompany(null);
      setIsAddDirectoryModalOpen(false);
      return;
    }

    // 2. If adding a company from Not Listed, remove it from Not Listed
    const notListedId = selectedNotListedForAdd?.id || newCompany.originalId;
    if (notListedId) {
      setNotListedCompanies((prev) =>
        prev.filter((item) => item.id !== notListedId)
      );
      setSelectedNotListedForAdd(null);
    }

    // 3. Add to Directory List
    setDirectoryCompanies((prev) => [
      {
        ...newCompany,
        sNo: prev.length + 1,
        totalRecruiters: newCompany.totalRecruiters ?? 1,
        totalPost: newCompany.totalPost ?? 1,
        totalSelections: newCompany.totalSelections ?? 0,
      },
      ...prev,
    ]);

    setIsAddDirectoryModalOpen(false);
  };

  return (
    <div className="w-full space-y-6 max-w-7xl mx-auto pb-10 font-['Inter',sans-serif]">
      {/* 1. PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Company List &amp; Logos
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage company brand logos, verified directories, and unlisted employer profiles.
          </p>
        </div>
      </div>

      {/* 3 TOP PILL TABS */}
      <CompanyLogoTabs
        activeTab={activeTab}
        onTabChange={(tabId) => setActiveTab(tabId)}
      />

      {/* TAB 1: WEBSITE LOGO (Original page content preserved) */}
      {activeTab === "website-logo" && (
        <div className="space-y-6">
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
        </div>
      )}

      {/* TAB 2: COMPANY LIST (Company Directory List Table) */}
      {activeTab === "company-list" && (
        <CompanyDirectoryListTable
          companies={filteredDirectoryCompanies}
          totalCount={filteredDirectoryCompanies.length}
          searchTerm={dirSearchTerm}
          onSearchChange={setDirSearchTerm}
          companyTypeFilter={dirCompanyTypeFilter}
          onCompanyTypeFilterChange={setDirCompanyTypeFilter}
          onAddCompany={() => {
            setSelectedNotListedForAdd(null);
            setEditingDirectoryCompany(null);
            setIsAddDirectoryModalOpen(true);
          }}
          onViewCompany={handleOpenViewDirectoryModal}
        />
      )}

      {/* TAB 3: NOT LIST (Not Listed Companies / Pending Approvals Table) */}
      {activeTab === "not-list" && (
        <NotListedCompaniesTable
          companies={notListedCompanies}
          onDeleteCompany={handleDeleteNotListed}
          onAddToList={handleOpenAddToListModal}
          onViewCompany={handleOpenViewNotListedModal}
        />
      )}

      {/* ADD / EDIT MODAL FOR WEBSITE LOGO */}
      <AddEditCompanyModal
        isOpen={isAddEditModalOpen}
        onClose={() => {
          setIsAddEditModalOpen(false);
          setEditingCompany(null);
        }}
        onSave={handleSaveCompany}
        company={editingCompany}
      />

      {/* DELETE CONFIRM MODAL FOR WEBSITE LOGO */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingCompany(null);
        }}
        onConfirm={handleConfirmDelete}
        company={deletingCompany}
      />

      {/* ADD / EDIT COMPANY IN DIRECTORY MODAL */}
      <AddDirectoryCompanyModal
        isOpen={isAddDirectoryModalOpen}
        onClose={() => {
          setIsAddDirectoryModalOpen(false);
          setSelectedNotListedForAdd(null);
          setEditingDirectoryCompany(null);
        }}
        onSave={handleSaveDirectoryCompany}
        company={editingDirectoryCompany || selectedNotListedForAdd}
        isEdit={Boolean(editingDirectoryCompany)}
      />

      {/* VIEW / EDIT / ADD TO LIST MODAL FOR DIRECTORY & NOT LISTED */}
      <CompanyDetailsViewModal
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setViewingCompany(null);
          setIsModalFromNotListed(false);
        }}
        company={viewingCompany}
        isNotListed={isModalFromNotListed}
        onAddToList={handleConfirmAddToList}
        onOpenAddDirectoryModal={(companyData) => {
          setIsViewModalOpen(false);
          setViewingCompany(null);
          setIsModalFromNotListed(false);
          setSelectedNotListedForAdd(companyData);
          setIsAddDirectoryModalOpen(true);
        }}
        onEdit={handleOpenEditDirectoryModal}
        onDelete={handleDeleteFromModal}
        onSave={handleSaveNotListedCompany}
      />
    </div>
  );
}
