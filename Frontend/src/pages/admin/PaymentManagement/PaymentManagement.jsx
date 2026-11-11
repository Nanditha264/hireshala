import { useState, useMemo } from "react";
import PaymentStatsCards from "./components/PaymentStatsCards";
import PaymentTable from "./components/PaymentTable";
import CollectionAnalytics from "./components/CollectionAnalytics";
import { computeDynamicKpiStats } from "./data/mockPaymentData";

const PaymentManagement = () => {
  const [selectedService, setSelectedService] = useState("All");

  // Top stats ONLY change when a service pill (selectedService) is clicked!
  const stats = useMemo(() => {
    return computeDynamicKpiStats(selectedService);
  }, [selectedService]);

  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      {/* Top Header */}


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
