import React, { useState, useMemo } from "react";
import {
  Search,
  RotateCcw,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  mockTransactions,
  serviceFilters,
} from "../data/mockPaymentData";
import PaymentDetailModal from "./PaymentDetailModal";
import ViewButton from "../../../../components/admin/common/ViewButton";

const PaymentTable = ({
  selectedService: propService = "All",
  onServiceChange,
}) => {
  const [localService, setLocalService] = useState("All");
  const selectedService = onServiceChange ? propService : localService;
  const setSelectedService = onServiceChange || setLocalService;
  const [dateRangePreset, setDateRangePreset] = useState("All Time");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 8;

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

  // Reset all filters
  const handleReset = () => {
    setSelectedService("All");
    setDateRangePreset("All Time");
    setFromDate("");
    setToDate("");
    setSearchQuery("");
    setCurrentPage(1);
  };

  // Dynamic Filtering: Service, Date Range, & Universal Search across ALL fields
  const filteredTransactions = useMemo(() => {
    return mockTransactions.filter((item) => {
      // 0. Only Successful payments
      if (item.paymentStatus !== "Success") {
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
        ];

        const matches = searchableValues.some((val) =>
          String(val || "")
            .toLowerCase()
            .includes(query)
        );

        if (!matches) {
          return false;
        }
      }

      return true;
    });
  }, [selectedService, fromDate, toDate, searchQuery]);

  // Pagination calculation
  const totalEntries = filteredTransactions.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / rowsPerPage));

  React.useEffect(() => {
    setCurrentPage(1);
  }, [selectedService, fromDate, toDate, searchQuery]);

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
                  className="w-full h-9 bg-white border border-slate-200 rounded-lg pl-8 pr-3 text-[11px] text-slate-600 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-2xs font-normal"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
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

            {/* Reset Button */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={handleReset}
                className="h-9 px-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-normal text-slate-500 flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-2xs hover:text-red-600 hover:border-red-200"
              >
                <RotateCcw className="w-3 h-3 text-slate-400" />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Data Table with Action Column */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="border-b border-slate-200/70 bg-slate-50/70 text-slate-500 font-medium">
                <th className="py-2.5 px-3 whitespace-nowrap">SN</th>
                <th className="py-2.5 px-3 whitespace-nowrap">HS Unique ID</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Name</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Email ID</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Mobile No</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Transaction ID</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Service Name</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Amount</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Payment Method</th>
                <th className="py-2.5 px-3 whitespace-nowrap">UTR No</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Payment Date</th>
                <th className="py-2.5 px-3 whitespace-nowrap">Service Expiry Date</th>
                <th className="py-2.5 px-3 whitespace-nowrap text-center">Payment Status</th>
                <th className="py-2.5 px-3 text-center whitespace-nowrap sticky right-0 bg-[#F8FAFC] border-l border-slate-200/70 text-slate-500 font-medium z-20">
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
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                        Success
                      </span>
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

        {/* Pagination Section */}
        <div className="p-3 sm:px-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] text-slate-400 font-normal">
          <div>
            {totalEntries > 0 ? (
              <span>
                Showing <span className="font-medium text-slate-600">{startIndex + 1}</span>-
                <span className="font-medium text-slate-600">{endIndex}</span> of{" "}
                <span className="font-medium text-slate-600">{totalEntries}</span> records
              </span>
            ) : (
              <span>0 records</span>
            )}
          </div>

          {/* Page numbers */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="w-7 h-7 rounded-md flex items-center justify-center border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              if (
                totalPages > 5 &&
                page > 2 &&
                page < totalPages &&
                Math.abs(page - currentPage) > 1
              ) {
                if (page === 3) {
                  return (
                    <span key={page} className="px-1 text-slate-300">
                      ...
                    </span>
                  );
                }
                return null;
              }

              const isPageActive = currentPage === page;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`w-7 h-7 rounded-md text-[11px] font-normal transition-colors cursor-pointer ${isPageActive
                    ? "bg-blue-600 text-white font-medium shadow-2xs"
                    : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-50"
                    }`}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="w-7 h-7 rounded-md flex items-center justify-center border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>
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
