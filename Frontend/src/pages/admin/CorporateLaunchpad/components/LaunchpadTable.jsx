import React, { useState, useMemo } from "react";
import { Search, Download, X } from "lucide-react";
import CommonPagination from "../../../../components/admin/common/CommonPagination";
import StatusFilterDropdown from "../../../../components/admin/common/StatusFilterDropdown";

export default function LaunchpadTable({
  items = [],
  columns = [],
  statusOptions = [],
  searchPlaceholder = "Search...",
  searchFields = ["name", "email", "phone", "whatsapp"],
  onOpenViewProfile,
  onExportCSV,
  itemTypeLabel = "records.",
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter logic
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch = searchFields.some((field) => {
        const val = item[field];
        return val && String(val).toLowerCase().includes(term);
      });

      const matchesStatus =
        statusFilter === "ALL" ||
        (item.status || "").toUpperCase() === statusFilter.toUpperCase() ||
        (statusFilter === "Running" && (item.status || "").includes("Running"));

      return matchesSearch && matchesStatus;
    });
  }, [items, searchTerm, statusFilter, searchFields]);

  // Pagination logic
  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(start, start + itemsPerPage);
  }, [filteredItems, currentPage, itemsPerPage]);

  const startRange = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endRange = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-200/80 shadow-[0_2px_15px_rgba(0,0,0,0.03)] overflow-hidden transition-all font-['Inter']">
      {/* Top Filter & Actions Bar */}
      <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
        {/* Search Input Box */}
        <div className="relative flex-1 w-full max-w-xl">
          <Search className="w-4 h-4 text-[#9AAAC0] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full h-[42px] pl-10 pr-9 bg-white border border-[#D8E1EF] rounded-[10px] text-xs sm:text-sm text-[#26364D] placeholder-[#9AAAC0] outline-hidden focus:border-[#2166E8] transition"
          />
          {searchTerm && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setSearchTerm("");
                setCurrentPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status Dropdown & Export Button */}
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:gap-3 w-full md:w-auto">
          {/* Status Filter Dropdown */}
          <StatusFilterDropdown
            value={statusFilter}
            onChange={(val) => {
              setStatusFilter(val);
              setCurrentPage(1);
            }}
            options={statusOptions}
            buttonClassName="flex h-[42px] w-full sm:w-auto items-center justify-between gap-1.5 rounded-[10px] border border-[#D8E1EF] bg-white px-3.5 text-[12.5px] sm:text-[14px] font-medium text-[#34445C] outline-hidden focus:border-[#2166E8] transition cursor-pointer"
          />

          {/* Export CSV Button */}
          <button
            type="button"
            onClick={onExportCSV}
            className="flex h-[42px] w-full sm:w-auto items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#D8E1EF] bg-white px-3.5 text-[12.5px] sm:text-[14px] font-medium text-[#145BE7] transition hover:bg-[#F4F8FF] cursor-pointer"
          >
            <Download size={16} className="shrink-0 text-[#145BE7]" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Table Container - Mobile Responsive Scroll */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-gray-200/80 bg-gray-50/40 text-gray-500 font-semibold text-[11px] tracking-wider uppercase">
              {columns.map((col, idx) => (
                <th key={idx} scope="col" className={`py-3.5 px-4 sm:px-6 ${col.headerClass || ""}`}>
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-800 font-medium">
            {currentItems.length > 0 ? (
              currentItems.map((item, index) => {
                const serialNum = (currentPage - 1) * itemsPerPage + index + 1;
                return (
                  <tr key={item.id || index} className="hover:bg-blue-50/30 transition-colors group">
                    {columns.map((col, cIdx) => (
                      <td key={cIdx} className={`py-4 px-4 sm:px-6 ${col.cellClass || ""}`}>
                        {col.render ? col.render(item, serialNum, onOpenViewProfile) : item[col.key]}
                      </td>
                    ))}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={columns.length} className="py-12 text-center text-gray-400">
                  No records found matching your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer Bar */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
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
