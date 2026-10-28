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
import ViewButton from "../../../../components/admin/common/ViewButton";
import AdminSearchBar from "../../../../components/admin/common/AdminSearchBar";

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
        <AdminSearchBar
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          onClear={() => {
            setSearchTerm("");
            setCurrentPage(1);
          }}
          placeholder="Search by company name"
          className="lg:flex-1"
        />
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
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition ${statusFilter === status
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
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
              <th className="py-3 px-3 text-center w-12">S.No</th>
              <th className="py-3 px-3 text-center w-16">LOGO</th>
              <th
                onClick={() => handleSort("name")}
                className="py-3 px-3 cursor-pointer hover:text-slate-700 transition"
              >
                <div className="flex items-center gap-1">
                  COMPANY
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort("industry")}
                className="py-3 px-3 cursor-pointer hover:text-slate-700 transition"
              >
                <div className="flex items-center gap-1">
                  INDUSTRY
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th
                onClick={() => handleSort("recruiters")}
                className="py-3 px-3 cursor-pointer hover:text-slate-700 transition text-center"
              >
                <div className="flex items-center justify-center gap-1">
                  RECRUITERS
                  <ArrowUpDown className="w-3 h-3 text-slate-400" />
                </div>
              </th>
              <th className="py-3 px-3 text-center">ACTIVE JOBS</th>
              <th className="py-3 px-3 text-center">APPLICATIONS</th>
              <th className="py-3 px-3 text-center">VERIFICATION STATUS</th>
              <th className="py-3 px-3 text-center">LAST ACTIVITY</th>
              <th className="py-3 px-3 text-center sticky right-0 bg-[#FAFBFD] z-10">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {paginatedCompanies.length === 0 ? (
              <tr>
                <td colSpan="10" className="py-12 text-center text-slate-400 text-xs">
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
                    className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600"
                  >
                    {/* S.No */}
                    <td className="px-3 py-2.5 text-center font-normal text-slate-400 whitespace-nowrap">
                      {globalIndex}
                    </td>

                    {/* Logo */}
                    <td className="px-3 py-2.5 text-center">
                      <div className="w-8 h-8 mx-auto flex items-center justify-center shrink-0">
                        <CompanyLogo logoType={company.logoType} name={company.name} />
                      </div>
                    </td>

                    {/* Company */}
                    <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-700">
                      <div>
                        <div>{company.name}</div>
                        <a
                          href={webUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] text-blue-600 hover:underline inline-flex items-center gap-0.5 mt-0.5"
                        >
                          {company.website}
                          <ExternalLink className="w-2.5 h-2.5 text-blue-400" />
                        </a>
                      </div>
                    </td>

                    {/* Industry */}
                    <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
                      {company.industry}
                    </td>

                    {/* Recruiters */}
                    <td className="px-3 py-2.5 text-center font-normal text-slate-600 whitespace-nowrap">
                      {company.recruiters}
                    </td>

                    {/* Active Jobs */}
                    <td className="px-3 py-2.5 text-center font-normal text-slate-600 whitespace-nowrap">
                      {company.activeJobs}
                    </td>

                    {/* Applications */}
                    <td className="px-3 py-2.5 text-center font-normal text-slate-600 whitespace-nowrap">
                      {company.applications}
                    </td>

                    {/* Status Badge */}
                    <td className="px-3 py-2.5 text-center whitespace-nowrap">
                      {company.status === "Verified" ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-normal bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                          <CheckCircle className="w-3 h-3" />
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-normal bg-amber-50 text-amber-600 border border-amber-200/60">
                          <Clock className="w-3 h-3" />
                          Pending
                        </span>
                      )}
                    </td>

                    {/* Last Activity */}
                    <td className="px-3 py-2.5 text-center font-normal text-slate-500 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {company.lastActivity}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                      <ViewButton onClick={() => onOpenViewModal(company)} label="View" />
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
