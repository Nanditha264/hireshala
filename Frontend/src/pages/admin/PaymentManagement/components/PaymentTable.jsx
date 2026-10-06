import { useState, useMemo } from "react";
import { Search, Download } from "lucide-react";
import { mockTransactions } from "../data/mockPaymentData";
import PaymentDetailModal from "./PaymentDetailModal";
import CommonPagination from "../../../../components/admin/common/CommonPagination";
import StatusFilterDropdown from "../../../../components/admin/common/StatusFilterDropdown";

const PaymentTable = () => {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterMode, setFilterMode] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedTxn, setSelectedTxn] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filterOptions = [
    { label: "ALL", value: "All", color: "text-[#18253A]" },
    { label: "Payment Done", value: "Payment Done", color: "text-[#16A34A]" },
    { label: "Pending", value: "Pending", color: "text-[#EA580C]" },
    { label: "Failed", value: "Failed", color: "text-[#DC2626]" },
    { label: "UPI Payments", value: "Upi", color: "text-[#10B981]" },
    { label: "Credit Card", value: "Credit Card", color: "text-[#16A34A]" },
    { label: "Net Banking", value: "Net Banking", color: "text-[#2563EB]" },
    { label: "Debit Card", value: "Debit Card", color: "text-[#EA580C]" },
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

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleFilterChange = (val) => {
    setFilterMode(val);
    setCurrentPage(1);
  };

  const startIndex = (currentPage - 1) * rowsPerPage;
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
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-slate-100/90 ">
      {/* Top Header / Filter Controls */}
      <div className="flex flex-col md:flex-row items-center gap-3 mb-5">
        {/* Left Search Bar - Stretches across all remaining space */}
        <div className="relative flex-1 w-full h-[38px] sm:h-[42px]">
          <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by student ID, transaction id..."
            className="w-full h-full pl-10 pr-4 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-[#1E293B] placeholder-[#9CA3AF] tracking-[0px] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-2xs"
          />
        </div>

        {/* Right Action Controls - Pinned to the right edge */}
        <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0">
          {/* Status Filter Dropdown */}
          <StatusFilterDropdown
            value={filterMode}
            onChange={handleFilterChange}
            options={filterOptions}
            allLabel="Status"
            align="right"
            dropdownWidth="w-[185px] sm:w-[200px]"
          />

          {/* Export Button */}
          <button
            type="button"
            onClick={handleExportCSV}
            className="h-[38px] sm:h-[42px] min-w-[89.46px] bg-blue-50 border border-blue-200 hover:border-blue-600 rounded-lg px-3.5 gap-2 flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95 shrink-0"
          >
            <Download className="w-4 h-4 text-[#2563EB] stroke-[2.2]" />
            <span className="font-semibold text-xs sm:text-sm text-[#2563EB] tracking-[0px]">
              Export
            </span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto ">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                S.NO
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                UNIQUE ID
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                TRANSACTION ID
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap text-center">
                TRANSACTION MODE
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                NAME
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                EMAIL ID
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                MOBILE
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                TIME/DATE
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                ENROLLMENT
              </th>
              <th className="py-3.5 pl-8 pr-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap">
                STATUS
              </th>
              <th className="py-3.5 px-4 font-semibold text-xs text-gray-600 uppercase tracking-wide leading-[14px] whitespace-nowrap text-center">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100/90">
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <tr
                  key={item.uniqueId}
                
                >
                  <td className="py-4 px-4 font-semibold text-[12px] text-[#99A1AF] leading-[16px] tracking-[0px]">
                    {item.sNo}
                  </td>
                  <td className="py-4 px-4 font-semibold text-[12px] text-[#374151] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.uniqueId}
                  </td>
                  <td className="py-4 px-4 font-medium text-[12px] text-[#6B7280] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.transactionId}
                  </td>
                  <td className="py-4 px-4 font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap text-center">
                    <span className={`block text-center ${item.modeColor}`}>{item.mode}</span>
                  </td>
                  <td className="py-4 px-4 font-semibold text-[13px] text-[#374151] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.name}
                  </td>
                  <td className="py-4 px-4 font-medium text-[14px] text-[#6B7280] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.email}
                  </td>
                  <td className="py-4 px-4 font-medium text-[13px] text-[#374151] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    {item.mobile}
                  </td>
                  <td className="py-4 px-4 font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    <span className="text-[#374151] font-medium block">
                      {item.date}
                    </span>
                    <span className="text-[#6B7280] text-[11px] block">
                      {item.time}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    <span className={item.enrollmentColor}>
                      {item.enrollment}
                    </span>
                  </td>
                  <td className="py-4 pl-8 pr-4 font-medium text-[12px] leading-[17.4px] tracking-[0px] whitespace-nowrap">
                    <span className={item.statusColor}>{item.status}</span>
                  </td>
                  <td className="py-4 px-4 text-center whitespace-nowrap">
                    <button
                      onClick={() => handleOpenDetail(item)}
                      className="w-[80px] h-[25px] rounded-[8px] bg-gradient-to-r from-[#1A56DB] to-[#0E2E75] hover:opacity-90 font-bold text-[12px] text-white tracking-[0px] leading-[16px] flex items-center justify-center text-center mx-auto shadow-2xs transition-all cursor-pointer active:scale-95"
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
          onRowsPerPageChange={(size) => {
            setRowsPerPage(size);
            setCurrentPage(1);
          }}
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