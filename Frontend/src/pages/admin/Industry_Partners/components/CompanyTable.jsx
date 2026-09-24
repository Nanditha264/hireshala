import React, { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Upload,
  Download,
  ExternalLink,
  ArrowUpDown,
  CheckCircle,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import CompanyLogo from "./CompanyLogos";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

const getSafeWebsiteUrl = (website) => {
  if (!website) return "#";

  const normalized = website.includes("://") ? website : `https://${website}`;

  try {
    const parsed = new URL(normalized);
    return parsed.protocol === "http:" || parsed.protocol === "https:"
      ? parsed.toString()
      : "#";
  } catch {
    return "#";
  }
};

export default function CompanyTable({
  companies,
  onOpenAddModal,
  onOpenImportModal,
  onOpenViewModal,
  onExportCSV,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filtering & Sorting logic
  const filteredCompanies = useMemo(() => {
    return companies.filter((comp) => {
      const matchesSearch =
        comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        comp.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
        comp.website.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" ||
        comp.status.toUpperCase() === statusFilter.toUpperCase();

      return matchesSearch && matchesStatus;
    });
  }, [companies, searchTerm, statusFilter]);

  const sortedCompanies = useMemo(() => {
    if (!sortField) return filteredCompanies;

    return [...filteredCompanies].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === "string") {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
      if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredCompanies, sortField, sortOrder]);

  // Pagination logic
  const totalPages = Math.ceil(sortedCompanies.length / itemsPerPage) || 1;
  const paginatedCompanies = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedCompanies.slice(start, start + itemsPerPage);
  }, [sortedCompanies, currentPage, itemsPerPage]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_2px_15px_rgba(0,0,0,0.03)] overflow-hidden">
      {/* Top Action & Search Bar */}
      <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3.5">
        {/* Search Input */}
        <div className="relative w-full lg:flex-1 lg:max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by company name"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-9 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="relative">
  <button
    type="button"
    onClick={() => setIsFilterOpen((prev) => !prev)}
    className="w-full lg:w-auto justify-center px-4 py-2.5 border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-xs font-semibold rounded-xl transition flex items-center gap-2"
  >
    Filter
    <ChevronDown className="w-3.5 h-4.5" />
  </button>

  {isFilterOpen && (
    <div className="absolute left-0 top-full mt-2 z-50 w-40 bg-white border border-gray-200 rounded-xl shadow-lg p-1.5">
      {["ALL", "Verified", "Pending"].map((status) => (
        <button
          key={status}
          type="button"
          onClick={() => {
            setStatusFilter(status);
            setCurrentPage(1);
            setIsFilterOpen(false);
          }}
          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition ${
            statusFilter === status
              ? "bg-blue-50 text-blue-600"
              : "text-gray-700 hover:bg-gray-50"
          }`}
        >
          {status === "ALL" ? "All" : status}
        </button>
      ))}
    </div>
  )}
</div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
          <button
            onClick={onOpenAddModal}
            type="button"
            className="w-full sm:w-auto justify-center px-4 py-2.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-semibold rounded-xl transition shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Company
          </button>

          <button
            onClick={onOpenImportModal}
            type="button"
            className="w-full sm:w-auto justify-center px-4 py-2.5 border border-[#3B82F6] text-[#2563EB] hover:bg-blue-50/60 text-xs font-semibold rounded-xl transition flex items-center gap-1.5"
          >
            Import Companies
            <Upload className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onExportCSV}
            type="button"
            className="w-full sm:w-auto justify-center px-4 py-2.5 border border-[#3B82F6] text-[#2563EB] hover:bg-blue-50/60 text-xs font-semibold rounded-xl transition flex items-center gap-1.5"
          >
            Export CSV
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] text-[11px] font-bold text-[#64748B] uppercase tracking-wider border-b border-gray-200/70">
              <th className="py-4 px-4 text-center w-16">S.NO</th>
              <th className="py-4 px-4">LOGO</th>
              <th
                onClick={() => handleSort("name")}
                className="py-4 px-4 cursor-pointer hover:text-blue-600 transition"
              >
                <div className="flex items-center gap-1">
                  COMPANY
                  <ArrowUpDown className="w-3 h-3 text-gray-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort("industry")}
                className="py-4 px-4 cursor-pointer hover:text-blue-600 transition"
              >
                <div className="flex items-center gap-1">
                  INDUSTRY
                  <ArrowUpDown className="w-3 h-3 text-gray-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort("recruiters")}
                className="py-4 px-4 cursor-pointer hover:text-blue-600 transition text-center"
              >
                <div className="flex items-center justify-center gap-1">
                  RECRUITERS
                  <ArrowUpDown className="w-3 h-3 text-gray-400" />
                </div>
              </th>
              <th className="py-4 px-4 text-center">ACTIVE JOBS</th>
              <th className="py-4 px-4 text-center">APPLICATIONS</th>
              <th className="py-4 px-4 text-center">VERIFICATION STATUS</th>
              <th className="py-4 px-4 text-center">LAST ACTIVITY</th>
              <th className="py-4 px-4 text-center">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {paginatedCompanies.length === 0 ? (
              <tr>
                <td colSpan="10" className="py-12 text-center text-gray-400 text-sm">
                  No company partners match your search criteria.
                </td>
              </tr>
            ) : (
              paginatedCompanies.map((company, index) => {
                const globalIndex = (currentPage - 1) * itemsPerPage + index + 1;
                const webUrl = getSafeWebsiteUrl(company.website);

                return (
                  <tr
                    key={company.id}
                    className="hover:bg-blue-50/20 transition-colors"
                  >
                    {/* S.No */}
                    <td className="py-4 px-4 text-center font-medium text-gray-500">
                      {globalIndex}
                    </td>

                    {/* Logo */}
                    <td className="py-4 px-4">
                      <div className="w-10 h-10 flex items-center justify-center shrink-0">
                        <CompanyLogo logoType={company.logoType} name={company.name} />
                      </div>
                    </td>

                    {/* Company */}
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-bold text-gray-900 leading-snug">
                          {company.name}
                        </div>
                        <a
                          href={webUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-[#2563EB] hover:underline inline-flex items-center gap-0.5 mt-0.5"
                        >
                          {company.website}
                          <ExternalLink className="w-3 h-3 text-blue-400" />
                        </a>
                      </div>
                    </td>

                    {/* Industry */}
                    <td className="py-4 px-4 font-medium text-gray-600">
                      {company.industry}
                    </td>

                    {/* Recruiters */}
                    <td className="py-4 px-4 text-center font-semibold text-gray-700">
                      {company.recruiters}
                    </td>

                    {/* Active Jobs */}
                    <td className="py-4 px-4 text-center font-semibold text-gray-700">
                      {company.activeJobs}
                    </td>

                    {/* Applications */}
                    <td className="py-4 px-4 text-center font-semibold text-gray-700">
                      {company.applications}
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4 text-center">
                      {company.status === "Verified" ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]">
                          <Clock className="w-3.5 h-3.5" />
                          Pending
                        </span>
                      )}
                    </td>

                    {/* Last Activity */}
                    <td className="py-4 px-4 text-center text-xs font-medium text-gray-600">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        {company.lastActivity}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-center">
                      <button
                        onClick={() => onOpenViewModal(company)}
                        type="button"
                        className="px-5 py-1.5 text-white text-xs font-semibold rounded-lg transition shadow-xs hover:opacity-90"
                        style={{ background: "linear-gradient(90deg, #1A56DB 0%, #0E2E75 100%)" }}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={sortedCompanies.length}
        rowsPerPage={itemsPerPage}
        onPageChange={(page) => setCurrentPage(page)}
        onRowsPerPageChange={(newSize) => {
          setItemsPerPage(newSize);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}
