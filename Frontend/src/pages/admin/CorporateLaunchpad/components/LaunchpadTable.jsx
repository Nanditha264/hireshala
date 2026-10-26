import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, Download } from 'lucide-react';
import CommonPagination from '../../../../components/admin/common/CommonPagination';

export default function LaunchpadTable({
  items = [],
  columns = [],
  statusOptions = [],
  searchPlaceholder = 'Search...',
  searchFields = ['name', 'email'],
  onOpenViewProfile,
  onExportCSV,
  itemTypeLabel = 'records.',
  // Fallback props if called with alternate API:
  enquiries,
  onViewProfile,
}) {
  const actualItems = enquiries || items || [];
  const handleView = onOpenViewProfile || onViewProfile;

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Filter items based on search and status
  const filteredItems = useMemo(() => {
    return actualItems.filter((item) => {
      // 1. Status filter
      if (statusFilter && statusFilter.toUpperCase() !== 'ALL') {
        const itemStatus = (item.status || '').toLowerCase();
        if (itemStatus !== statusFilter.toLowerCase()) {
          return false;
        }
      }

      // 2. Search term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase().trim();
        const matches = searchFields.some((field) => {
          const val = item[field];
          return val && String(val).toLowerCase().includes(term);
        });
        if (!matches) return false;
      }

      return true;
    });
  }, [actualItems, statusFilter, searchTerm, searchFields]);

  const totalItems = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [filteredItems, safePage, rowsPerPage]);

  const rangeStart = totalItems === 0 ? 0 : (safePage - 1) * rowsPerPage + 1;
  const rangeEnd = Math.min(safePage * rowsPerPage, totalItems);

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      {/* Search, Filter & Export Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full h-10 pl-10 pr-4 text-xs sm:text-[13px] rounded-xl border border-gray-200 bg-white placeholder-gray-400 text-gray-800 outline-none hover:border-gray-300 focus:border-blue-600 transition-all shadow-2xs"
          />
        </div>

        {/* Right side: Status Filter & Export Button */}
        <div className="flex items-center gap-3">
          {statusOptions.length > 0 && (
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none h-10 pl-3.5 pr-8 text-xs sm:text-[13px] rounded-xl border border-gray-200 bg-white text-gray-800 font-medium cursor-pointer outline-none hover:border-gray-300 focus:border-blue-600 transition-all shadow-2xs"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value || opt.label} value={opt.value || opt.label}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          )}

          {onExportCSV && (
            <button
              type="button"
              onClick={onExportCSV}
              className="h-10 inline-flex items-center gap-2 px-4 bg-blue-600 hover:bg-blue-700 active:scale-98 text-white rounded-xl text-xs sm:text-[13px] font-semibold shadow-xs transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Export</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto border border-gray-100 rounded-xl">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#f8f9fc] border-b border-gray-200">
              {columns.map((col, idx) => (
                <th
                  key={col.header || idx}
                  className={`py-3.5 px-4 text-xs font-bold text-gray-500 uppercase tracking-wider ${col.headerClass || ''}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {paginatedItems.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length || 7}
                  className="py-12 px-6 text-center text-sm text-gray-400"
                >
                  No {itemTypeLabel} match your criteria.
                </td>
              </tr>
            ) : (
              paginatedItems.map((item, rowIdx) => {
                const serialNum = (safePage - 1) * rowsPerPage + rowIdx + 1;
                return (
                  <tr
                    key={item.id || rowIdx}
                    className="hover:bg-blue-50/20 transition-colors"
                  >
                    {columns.map((col, colIdx) => (
                      <td
                        key={col.header || colIdx}
                        className={`py-4 px-4 text-xs ${col.cellClass || 'text-gray-700'}`}
                      >
                        {col.render
                          ? col.render(item, serialNum, handleView)
                          : item[col.key]}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <CommonPagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={totalItems}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={(size) => {
          setRowsPerPage(size);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}
