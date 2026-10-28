import React, { useState, useMemo } from "react";
import {
  Search,
  RotateCcw,
  Calendar as CalendarIcon,
  Download,
  X,
  ChevronDown,
} from "lucide-react";
import {
  mockTransactions,
  serviceFilters,
} from "../data/mockPaymentData";
import PaymentDetailModal from "./PaymentDetailModal";
import ViewButton from "../../../../components/admin/common/ViewButton";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

const PaymentTable = ({
  selectedService: propService = "All",
  onServiceChange,
  hidePills = false,
}) => {
  const [localService, setLocalService] = useState("All");
  const selectedService = onServiceChange ? propService : localService;
  const setSelectedService = onServiceChange || setLocalService;
  const [dateRangePreset, setDateRangePreset] = useState("All Time");
  const [paymentStatus, setPaymentStatus] = useState("All Payments");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Handle Preset Date Filters
  const handleDatePreset = (preset) => {
    setDateRangePreset(preset);

    if (preset === "Today") {
      setFromDate("2026-10-26");
      setToDate("2026-10-26");
    } else if (preset === "This Month") {
      setFromDate("2026-10-01");
      setToDate("2026-10-31");
    } else if (preset === "This Year") {
      setFromDate("2026-01-01");
      setToDate("2026-12-31");
    } else {
      setFromDate("");
      setToDate("");
    }
  };

  // Check if any filter is active
  const hasActiveFilters = Boolean(
    searchQuery.trim() !== "" ||
    selectedService !== "All" ||
    dateRangePreset !== "All Time" ||
    paymentStatus !== "All Payments" ||
    fromDate !== "" ||
    toDate !== ""
  );

  // Reset / Clear all filters cleanly
  const handleReset = () => {
    setSelectedService("All");
    setDateRangePreset("All Time");
    setPaymentStatus("All Payments");
    setFromDate("");
    setToDate("");
    setSearchQuery("");
    setCurrentPage(1);
  };

  // Dynamic Filtering: Service, Date Range, & Universal Search across ALL fields
  const filteredTransactions = useMemo(() => {
    return mockTransactions.filter((item) => {
      // 0. Payment status filter
      if (paymentStatus !== "All Payments" && item.paymentStatus !== paymentStatus) {
        return false;
      }

      // 1. Service filter
      if (selectedService !== "All" && item.serviceName !== selectedService) {
        return false;
      }

      // 2. Date range filter
      if (fromDate && item.dateRaw < fromDate) {
        return false;
      }
      if (toDate && item.dateRaw > toDate) {
        return false;
      }

      // 3. Universal Search across ALL fields
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const searchableValues = [
          item.sn,
          item.hsUniqueId,
          item.name,
          item.email,
          item.mobile,
          item.transactionId,
          item.serviceName,
          item.amount,
          item.formattedAmount,
          item.paymentMethod,
          item.utrNo,
          item.paymentDate,
          item.serviceExpiryDate,
          item.paymentStatus,
        ];
        return searchableValues.some((val) =>
          String(val || "").toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [mockTransactions, paymentStatus, selectedService, fromDate, toDate, searchQuery]);

  // Handle CSV Export
  const handleExport = () => {
    if (!filteredTransactions.length) return;

    const headers = [
      "SN",
      "HS Unique ID",
      "Name",
      "Email ID",
      "Mobile No",
      "Transaction ID",
      "Service Name",
      "Amount",
      "Payment Method",
      "UTR No",
      "Payment Date",
      "Service Expiry Date",
      "Status",
    ];

    const csvRows = [
      headers.join(","),
      ...filteredTransactions.map((t, idx) =>
        [
          idx + 1,
          `"${t.hsUniqueId || ""}"`,
          `"${t.name || ""}"`,
          `"${t.email || ""}"`,
          `"${t.mobile || ""}"`,
          `"${t.transactionId || ""}"`,
          `"${t.serviceName || ""}"`,
          `"${t.formattedAmount || ""}"`,
          `"${t.paymentMethod || ""}"`,
          `"${t.utrNo || ""}"`,
          `"${t.paymentDate || ""}"`,
          `"${t.serviceExpiryDate || ""}"`,
          `"${t.paymentStatus || ""}"`,
        ].join(",")
      ),
    ];

    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `payment_transactions_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Pagination calculation
  const totalEntries = filteredTransactions.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / rowsPerPage));

  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedService, fromDate, toDate, searchQuery, paymentStatus]);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalEntries);
  const currentRecords = filteredTransactions.slice(startIndex, endIndex);

  const handleRowClick = (txn) => {
    setSelectedTransaction({
      sNo: txn.sn,
      uniqueId: txn.hsUniqueId,
      transactionId: txn.transactionId,
      mode: txn.paymentMethod,
      name: txn.name,
      email: txn.email,
      mobile: txn.mobile,
      date: txn.paymentDate.split(" ").slice(0, 3).join(" "),
      time: txn.paymentDate.split(" ").slice(3).join(" "),
      enrollment: txn.serviceName,
      status: txn.paymentStatus,
      amount: txn.formattedAmount,
      utrNo: txn.utrNo,
      expiryDate: txn.serviceExpiryDate,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Service Filter Pills */}
      {!hidePills && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
          {serviceFilters.map((service) => {
            const isActive = selectedService === service;
            return (
              <button
                key={service}
                type="button"
                onClick={() => setSelectedService(service)}
                className={`px-3 py-1 rounded-lg text-xs font-normal whitespace-nowrap transition-all duration-150 cursor-pointer ${isActive
                  ? "bg-[#005DF6] text-white shadow-2xs font-medium"
                  : "bg-white text-slate-500 border border-slate-200/80 hover:bg-slate-50 hover:text-slate-700 shadow-2xs"
                  }`}
              >
                {service}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Payment Tracker Card */}
      <div className="bg-white rounded-xl border border-slate-200/70 shadow-2xs overflow-hidden">
        {/* Card Header */}
        <div className="p-3.5 sm:p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <h2 className="text-sm sm:text-base font-medium text-slate-700">
              Payment Tracker
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5 font-normal">
              Only successful payments count toward collected revenue.
            </p>
          </div>

          <span className="self-start sm:self-auto px-2.5 py-0.5 bg-slate-50 text-slate-400 rounded-full text-[11px] font-normal border border-slate-100">
            {totalEntries} records
          </span>
        </div>

        {/* Filters Toolbar with Search at Starting */}
        <div className="p-3 sm:p-4 bg-slate-50/50 border-b border-slate-100">
          <div className="flex flex-wrap lg:flex-nowrap items-end gap-2.5">
            {/* Search Input: At the starting */}
            <div className="flex-1 min-w-[220px]">
              <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
                Search transactions
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by ID, name, email, mobile, UTR, amount..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 bg-white border border-slate-200 rounded-lg pl-8 pr-8 text-[11px] text-slate-600 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-2xs font-normal"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    title="Clear search"
                    className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Payment / Interview Status Filter */}
            <div className="w-full sm:w-auto shrink-0">
              <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
                Status
              </label>
              <div className="relative">
                <select
                  value={paymentStatus}
                  onChange={(e) => {
                    setPaymentStatus(e.target.value);
                    setCurrentPage(1);
                  }}
                  className={`appearance-none h-9 pl-3 pr-8 rounded-lg text-xs font-normal transition-all shadow-2xs cursor-pointer outline-none ${
                    paymentStatus !== "All Payments"
                      ? "bg-blue-50/70 border border-[#005DF6]/40 text-[#005DF6] font-medium"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  <option value="All Payments">Status: All</option>
                  <option value="Success">Success</option>
                  <option value="Pending">Pending</option>
                  <option value="Failed">Failed</option>
                  <option value="INTERVIEW STATUS">INTERVIEW STATUS</option>
                </select>
                <ChevronDown
                  className={`w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                    paymentStatus !== "All Payments" ? "text-[#005DF6]" : "text-slate-400"
                  }`}
                />
              </div>
            </div>

            {/* Date Range Presets */}
            <div className="w-full sm:w-auto shrink-0">
              <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider mb-1">
                Date range
              </label>
              <div className="inline-flex bg-white rounded-lg border border-slate-200 p-0.5 shadow-2xs h-9 items-center">
                {["All Time", "Today", "This Month", "This Year"].map((preset) => {
                  const isPresetActive = dateRangePreset === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleDatePreset(preset)}
                      className={`h-full px-2.5 rounded-md text-[11px] font-normal transition-all whitespace-nowrap cursor-pointer ${isPresetActive
                        ? "bg-blue-600 text-white font-medium shadow-2xs"
                        : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                        }`}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* From Date */}
            <div className="w-[145px] shrink-0">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider">
                  From Date
                </label>
                {fromDate && (
                  <button
                    type="button"
                    onClick={() => {
                      setFromDate("");
                      setDateRangePreset("Custom");
                    }}
                    className="text-[10px] text-blue-600 hover:text-red-500 font-normal transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="relative group">
                <input
                  type="date"
                  value={fromDate}
                  onClick={(e) => e.target.showPicker?.()}
                  onChange={(e) => {
                    setFromDate(e.target.value);
                    setDateRangePreset("Custom");
                  }}
                  className={`w-full h-9 bg-white border ${fromDate
                    ? "border-blue-500 ring-1 ring-blue-500/10 text-slate-700 font-normal"
                    : "border-slate-200 text-slate-500 font-normal"
                    } rounded-lg px-2.5 pr-7 text-[11px] cursor-pointer hover:border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition-all shadow-2xs`}
                />
                <CalendarIcon
                  className={`w-3.5 h-3.5 ${fromDate ? "text-blue-500" : "text-slate-400 group-hover:text-slate-500"
                    } absolute right-2 top-2.5 pointer-events-none transition-colors`}
                />
              </div>
            </div>

            {/* To Date */}
            <div className="w-[145px] shrink-0">
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[10px] font-normal text-slate-400 uppercase tracking-wider">
                  To Date
                </label>
                {toDate && (
                  <button
                    type="button"
                    onClick={() => {
                      setToDate("");
                      setDateRangePreset("Custom");
                    }}
                    className="text-[10px] text-blue-600 hover:text-red-500 font-normal transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="relative group">
                <input
                  type="date"
                  value={toDate}
                  onClick={(e) => e.target.showPicker?.()}
                  onChange={(e) => {
                    setToDate(e.target.value);
                    setDateRangePreset("Custom");
                  }}
                  className={`w-full h-9 bg-white border ${toDate
                    ? "border-blue-500 ring-1 ring-blue-500/10 text-slate-700 font-normal"
                    : "border-slate-200 text-slate-500 font-normal"
                    } rounded-lg px-2.5 pr-7 text-[11px] cursor-pointer hover:border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition-all shadow-2xs`}
                />
                <CalendarIcon
                  className={`w-3.5 h-3.5 ${toDate ? "text-blue-500" : "text-slate-400 group-hover:text-slate-500"
                    } absolute right-2 top-2.5 pointer-events-none transition-colors`}
                />
              </div>
            </div>

            {/* Reset Filters Button */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Reset all filters"
                disabled={!hasActiveFilters}
                className={`h-9 px-3 rounded-lg text-xs font-normal flex items-center justify-center gap-1.5 transition-all shadow-2xs ${
                  hasActiveFilters
                    ? "bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 hover:border-slate-300 cursor-pointer"
                    : "bg-white text-slate-400 border border-slate-200 opacity-50 cursor-not-allowed"
                }`}
              >
                <RotateCcw className={`w-3.5 h-3.5 ${hasActiveFilters ? "text-slate-500" : "text-slate-400"}`} />
                <span>Reset Filters</span>
              </button>
            </div>

            {/* Export Button */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={handleExport}
                className="h-9 px-3.5 rounded-lg bg-[#0A58D0] hover:bg-[#0848AA] text-white text-xs font-normal flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-white" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>

        {/* Data Table with Action Column */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[11px] font-['Inter',sans-serif]">
            <thead>
              <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
                <th className="py-3 px-3 whitespace-nowrap text-center w-12">S.No</th>
                <th className="py-3 px-3 whitespace-nowrap">HS Unique ID</th>
                <th className="py-3 px-3 whitespace-nowrap">Name</th>
                <th className="py-3 px-3 whitespace-nowrap">Email ID</th>
                <th className="py-3 px-3 whitespace-nowrap">Mobile No</th>
                <th className="py-3 px-3 whitespace-nowrap">Transaction ID</th>
                <th className="py-3 px-3 whitespace-nowrap">Service Name</th>
                <th className="py-3 px-3 whitespace-nowrap">Amount</th>
                <th className="py-3 px-3 whitespace-nowrap">Payment Method</th>
                <th className="py-3 px-3 whitespace-nowrap">UTR No</th>
                <th className="py-3 px-3 whitespace-nowrap">Payment Date</th>
                <th className="py-3 px-3 whitespace-nowrap">Service Expiry Date</th>
                <th className="py-3 px-3 whitespace-nowrap text-center">Payment Status</th>
                <th className="py-3 px-3 text-center whitespace-nowrap sticky right-0 bg-[#FAFBFD] border-l border-slate-200/70 text-slate-400 font-medium z-20">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-normal text-slate-600">
              {currentRecords.length === 0 ? (
                <tr>
                  <td colSpan={14} className="py-10 text-center text-slate-400 font-normal">
                    No transactions found matching your filters.
                  </td>
                </tr>
              ) : (
                currentRecords.map((item, index) => (
                  <tr
                    key={item.sn || item.hsUniqueId}
                    className="hover:bg-blue-50/30 transition-colors group"
                  >
                    <td className="py-2.5 px-3 text-slate-400 font-normal">
                      {startIndex + index + 1}
                    </td>
                    <td className="py-2.5 px-3 font-normal text-blue-600">
                      {item.hsUniqueId}
                    </td>
                    <td className="py-2.5 px-3 font-normal text-slate-700 whitespace-nowrap">
                      {item.name}
                    </td>
                    <td className="py-2.5 px-3 text-slate-400 whitespace-nowrap font-normal">
                      {item.email}
                    </td>
                    <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                      {item.mobile}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-500 text-[10px] whitespace-nowrap">
                      {item.transactionId}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap font-normal">
                      {item.serviceName}
                    </td>
                    <td className="py-2.5 px-3 font-medium text-slate-700 whitespace-nowrap">
                      {item.formattedAmount}
                    </td>
                    <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                      {item.paymentMethod}
                    </td>
                    <td className="py-2.5 px-3 font-mono text-slate-400 text-[10px] whitespace-nowrap">
                      {item.utrNo}
                    </td>
                    <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                      {item.paymentDate}
                    </td>
                    <td className="py-2.5 px-3 text-slate-500 whitespace-nowrap font-normal">
                      {item.serviceExpiryDate}
                    </td>
                    <td className="py-2.5 px-3 text-center whitespace-nowrap">
                      {item.paymentStatus === "INTERVIEW STATUS" ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-blue-50 text-[#005DF6] border border-blue-200/60">
                          INTERVIEW STATUS
                        </span>
                      ) : item.paymentStatus === "Pending" ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-amber-50 text-amber-700 border border-amber-200/60">
                          Pending
                        </span>
                      ) : item.paymentStatus === "Failed" ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-rose-50 text-rose-700 border border-rose-200/60">
                          Failed
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                          {item.paymentStatus || "Success"}
                        </span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.05)] z-10 transition-colors">
                      <ViewButton
                        onClick={() => handleRowClick(item)}
                        label="View"
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Proper Common Pagination Component */}
        <CommonPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalEntries}
          rowsPerPage={rowsPerPage}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(size) => {
            setRowsPerPage(size);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <PaymentDetailModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedTransaction(null);
          }}
          transaction={selectedTransaction}
        />
      )}
    </div>
  );
};

export default PaymentTable;
