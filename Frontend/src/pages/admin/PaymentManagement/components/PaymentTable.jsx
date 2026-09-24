import React, { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown, Download, ChevronLeft, ChevronRight } from "lucide-react";
import { mockTransactions } from "../data/mockPaymentData";
import PaymentDetailModal from "./PaymentDetailModal";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

const PaymentTable = () => {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filterOptions = [
    { label: "All Transactions", value: "All", color: "text-[#1E293B]" },
    { label: "Payment Done", value: "Payment Done", color: "text-emerald-600" },
    { label: "Pending", value: "Pending", color: "text-orange-500" },
    { label: "Failed", value: "Failed", color: "text-red-500" },
    { label: "UPI Payments", value: "Upi", color: "text-purple-600" },
    { label: "Credit Card", value: "Credit Card", color: "text-emerald-600" },
    { label: "Net Banking", value: "Net Banking", color: "text-blue-600" },
    { label: "Debit Card", value: "Debit Card", color: "text-orange-500" },
  ];

  const handleUpdateStatus = (uniqueId, newStatus) => {
    setTransactions((prev) =>
      prev.map((item) => {
        if (item.uniqueId === uniqueId) {
          const updatedStatusColor =
            newStatus === "Payment Done"
              ? "text-emerald-500 font-semibold"
              : newStatus === "Pending"
                ? "text-orange-500 font-semibold"
                : "text-red-500 font-semibold";
          return { ...item, status: newStatus, statusColor: updatedStatusColor };
        }
        return item;
      })
    );
    setSelectedTxn((prev) =>
      prev && prev.uniqueId === uniqueId ? { ...prev, status: newStatus } : prev
    );
  };

  // Filter transactions based on search and dropdown
  const filteredData = useMemo(() => {
    return transactions.filter((item) => {
      const matchesSearch =
        item.uniqueId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.transactionId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.mobile.includes(searchTerm) ||
        item.enrollment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.mode.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter =
        filterMode === "All" ||
        item.status === filterMode ||
        item.mode === filterMode ||
        item.enrollment === filterMode;

      return matchesSearch && matchesFilter;
    });
  }, [transactions, searchTerm, filterMode]);

  // Dynamic Pagination calculations
  const totalEntries = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / rowsPerPage));

  // Reset page when search or filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterMode, rowsPerPage]);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalEntries);
  const paginatedData = useMemo(() => {
    return filteredData.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredData, startIndex, rowsPerPage]);

  const handleOpenDetail = (txn) => {
    setSelectedTxn(txn);
    setIsModalOpen(true);
  };

  const handleExportCSV = () => {
    const headers = [
      "S NO",
      "UNIQUE ID",
      "TRANSACTION ID",
      "TRANSACTION MODE",
      "NAME",
      "EMAIL ID",
      "MOBILE",
      "DATE",
      "TIME",
      "ENROLLMENT",
      "STATUS",
    ];

    const rows = filteredData.map((t) => [
      t.sNo,
      t.uniqueId,
      t.transactionId,
      t.mode,
      `"${t.name}"`,
      t.email,
      t.mobile,
      t.date,
      t.time,
      `"${t.enrollment}"`,
      t.status,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Payment_Management_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-slate-100/90">
      {/* Top Header / Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:gap-4 mb-5">
        {/* Left Search Bar - Full width on mobile, max 501.12px on desktop */}
        <div className="relative w-full md:max-w-[501.12px] h-[36px] md:h-[33.27px]">
          <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by student ID, transaction id..."
            className="w-full h-full pl-10 pr-4 bg-white border border-slate-200 rounded-lg font-['Inter'] font-normal text-[12.18px] text-[#1E293B] placeholder-[#9CA3AF] tracking-[0px] leading-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-2xs"
          />
        </div>

        {/* Right Action Controls - Side by side row on mobile */}
        <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto">
          {/* Custom Popover Dropdown Filter - Exact UI Matching Reference Screenshot */}
          <div className="relative flex-1 md:flex-initial w-full md:w-[185px]" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsFilterOpen((prev) => !prev)}
              className="w-full h-[36px] md:h-[33.66px] px-3.5 bg-white border border-slate-200 rounded-lg font-['Inter'] font-semibold text-[12.18px] tracking-[0px] leading-[17.4px] flex items-center justify-between transition-all cursor-pointer shadow-2xs hover:border-slate-300"
            >
              <span className={filterOptions.find((opt) => opt.value === filterMode)?.color || "text-[#374151]"}>
                {filterOptions.find((opt) => opt.value === filterMode)?.label || "All Transactions"}
              </span>
              <ChevronDown className={`w-4 h-4 text-[#374151] transition-transform duration-200 ${isFilterOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu Panel - Header "Status", divider line, colored list */}
            {isFilterOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-full min-w-[195px] bg-white rounded-2xl border border-slate-100 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] p-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                {/* Header Title */}
                <div className="font-['Inter'] font-bold text-[14px] text-[#0F172A] px-2.5 pb-2 mb-2 border-b border-slate-100">
                  Status
                </div>

                {/* Options List */}
                <div className="space-y-1 font-['Inter'] max-h-[260px] overflow-y-auto">
                  {filterOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setFilterMode(opt.value);
                        setIsFilterOpen(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[13px] font-bold transition-colors cursor-pointer flex items-center justify-between ${opt.color
                        } ${filterMode === opt.value
                          ? "bg-slate-100/90"
                          : "hover:bg-slate-50"
                        }`}
                    >
                      <span>{opt.label}</span>
                      {filterMode === opt.value && (
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Export Button */}
          <button
            onClick={handleExportCSV}
            className="h-[36px] md:h-[33.66px] min-w-[89.46px] bg-white border-[0.87px] border-[#2563EB] hover:bg-blue-50/60 rounded-[6.96px] px-[13.92px] py-[6.96px] gap-[6.96px] flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95 shrink-0"
          >
            <Download className="w-[14px] h-[14px] text-[#2563EB] stroke-[2.2]" />
            <span className="font-['Inter'] font-medium text-[12.18px] text-[#2563EB] tracking-[0px] leading-[17.4px]">
              Export
            </span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-xl border border-slate-100/90">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          {/* Table Header - Exact Figma Specs: Font Inter 600, Size 12px, Line Height 14.36px, Tracking 0.48px, Color #6B7280 */}
          <thead>
            <tr className="border-b border-slate-100 bg-[#F8FAFC]">
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                S NO
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                UNIQUE ID
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                TRANSACTION ID
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap text-center">
                TRANSACTION MODE
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                NAME
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                EMAIL ID
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                MOBILE
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                TIME/DATE
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                ENROLLMENT
              </th>
              <th className="py-3.5 pl-8 pr-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap">
                STATUS
              </th>
              <th className="py-3.5 px-4 font-['Inter'] font-semibold text-[12px] text-[#6B7280] uppercase tracking-[0.48px] leading-[14.36px] whitespace-nowrap text-center">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100/90">
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <tr
                  key={item.uniqueId}
                  className="hover:bg-slate-50/60 transition-colors group"
                >
                  {/* S NO - Exact Figma Specs: Font Inter 400, Size 12px, Line Height 16px, Color #99A1AF */}
                  <td className="py-4 px-4 font-['Inter'] font-normal text-[12px] text-[#99A1AF] leading-[16px] tracking-[0px]">
                    {item.sNo}
                  </td>

                  {/* UNIQUE ID - Exact Figma Specs: Font Inter 500, Size 12px, Line Height 17.4px, Color #374151 */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] text-[#374151] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.uniqueId}
                  </td>

                  {/* TRANSACTION ID */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] text-[#6B7280] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.transactionId}
                  </td>

                  {/* TRANSACTION MODE */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap text-center">
                    <span className={`block text-center ${item.modeColor}`}>{item.mode}</span>
                  </td>

                  {/* NAME */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] text-[#374151] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.name}
                  </td>

                  {/* EMAIL ID */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] text-[#6B7280] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.email}
                  </td>

                  {/* MOBILE */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] text-[#374151] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.mobile}
                  </td>

                  {/* TIME/DATE */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    <span className="text-[#374151] font-medium block">
                      {item.date}
                    </span>
                    <span className="text-[#6B7280] text-[11px] block">
                      {item.time}
                    </span>
                  </td>

                  {/* ENROLLMENT */}
                  <td className="py-4 px-4 font-['Inter'] font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    <span className={item.enrollmentColor}>
                      {item.enrollment}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="py-4 pl-8 pr-4 font-['Inter'] font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    <span className={item.statusColor}>{item.status}</span>
                  </td>

                  {/* ACTIONS - Exact Figma Specs: Width 80px, Height 25px, Radius 8px, Gradient #1A56DB to #0E2E75, Font Inter 700 12px #FFFFFF */}
                  <td className="py-4 px-4 text-center whitespace-nowrap">
                    <button
                      onClick={() => handleOpenDetail(item)}
                      className="w-[80px] h-[25px] rounded-[8px] bg-gradient-to-r from-[#1A56DB] to-[#0E2E75] hover:opacity-90 font-['Inter'] font-bold text-[12px] text-white tracking-[0px] leading-[16px] flex items-center justify-center text-center mx-auto shadow-2xs transition-all cursor-pointer active:scale-95"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={11}
                  className="py-8 text-center text-xs text-slate-400 font-medium"
                >
                  No matching transaction records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Shared Common Pagination */}
      <div className="mt-4">
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalEntries}
          rowsPerPage={rowsPerPage}
          onPageChange={(page) => setCurrentPage(page)}
          onRowsPerPageChange={(size) => setRowsPerPage(size)}
        />
      </div>

      {/* Transaction Detail Modal */}
      <PaymentDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        transaction={selectedTxn}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
};

export default PaymentTable;
