import React, { useState, useMemo } from "react";
import { AlertCircle } from "lucide-react";
import PaymentStatsCards from "./components/PaymentStatsCards";
import PaymentTable from "./components/PaymentTable";
import CollectionAnalytics from "./components/CollectionAnalytics";
import {
  mockTransactions,
  computeDynamicKpiStats,
} from "./data/mockPaymentData";

const PaymentManagement = () => {
  const [selectedService, setSelectedService] = useState("All");

  // Top stats ONLY change when a service pill (selectedService) is clicked!
  // Clicking Today, Week, Month, Date range, or search does NOT change stats.
  const stats = useMemo(() => {
    return computeDynamicKpiStats(mockTransactions, selectedService);
  }, [selectedService]);

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      {/* Top Header / Subtitle Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white px-4 py-3 rounded-xl border border-slate-200/70 shadow-2xs">
        <div>
          <p className="text-xs text-slate-500 font-normal">
            Track confirmed collections by service, date and transaction ID in one simple view.
          </p>
        </div>

        {/* Demo Status Tag */}
        <div className="self-start sm:self-auto shrink-0">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-normal tracking-wide text-blue-600 bg-blue-50/70 border border-blue-100 uppercase">
            <AlertCircle className="w-3 h-3 shrink-0 text-blue-500" />
            Demo Data - Not Live Transactions
          </span>
        </div>
      </div>

      {/* Top 4 KPI Summary Stat Cards (changes ONLY on service pill click) */}
      <PaymentStatsCards stats={stats} />

      {/* Main Payment Tracker Table */}
      <PaymentTable
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />

      {/* Collection Analytics Section */}
      <CollectionAnalytics
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />
    </div>
  );
};

export default PaymentManagement;
