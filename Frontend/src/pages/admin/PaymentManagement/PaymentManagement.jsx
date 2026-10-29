import React, { useState, useMemo } from "react";
import { CreditCard } from "lucide-react";
import { AdminPageHeader } from "../../../components/admin/common";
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
  const stats = useMemo(() => {
    return computeDynamicKpiStats(mockTransactions, selectedService);
  }, [selectedService]);

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      {/* Top Header */}
      <AdminPageHeader
        title="Payment Management"
        subtitle="Track incoming platform transactions, revenue collections, and service analytics."
        icon={CreditCard}
      />

      {/* Top 4 KPI Summary Stat Cards with Service Filter Pills on top */}
      <PaymentStatsCards
        stats={stats}
        selectedService={selectedService}
        onSelectService={setSelectedService}
      />

      {/* Main Payment Tracker Table (stays synced with selectedService) */}
      <PaymentTable
        selectedService={selectedService}
        onServiceChange={setSelectedService}
        hidePills={true}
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
