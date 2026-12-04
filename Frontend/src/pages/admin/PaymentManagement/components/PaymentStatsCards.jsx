import { memo } from "react";
import { AdminFilterTabs, AdminStatsGrid } from "../../../../components/admin/common";
import { EMPTY_KPI_STATS, SERVICE_FILTERS } from "../data/paymentHelpers";

const CARD_STYLES = {
  total_collected: "text-blue-600",
  successful_payments: "text-emerald-600",
  todays_collection: "text-amber-500",
  this_month: "text-indigo-600",
};

const PaymentStatsCards = ({
  stats = EMPTY_KPI_STATS,
  isLoading = false,
  selectedService = "All",
  onSelectService,
}) => {
  const safeStats = stats || EMPTY_KPI_STATS;
  const displayVal = (v) => (isLoading ? "..." : v ?? "0");

  const cards = [
    {
      id: "total_collected",
      title: "Total Collected",
      value: isLoading ? "..." : safeStats.totalCollected || "₹0",
      valColor: CARD_STYLES.total_collected,
    },
    {
      id: "successful_payments",
      title: "Successful Payments",
      value: displayVal(safeStats.successfulPayments),
      valColor: CARD_STYLES.successful_payments,
    },
    {
      id: "todays_collection",
      title: "Today's Collection",
      value: isLoading ? "..." : safeStats.todaysCollection || "₹0",
      valColor: CARD_STYLES.todays_collection,
    },
    {
      id: "this_month",
      title: "This Month",
      value: isLoading ? "..." : safeStats.thisMonth || "₹0",
      valColor: CARD_STYLES.this_month,
    },
  ];

  return (
    <div className="space-y-4 font-['Inter',sans-serif]">
      <AdminFilterTabs
        tabs={SERVICE_FILTERS}
        activeTab={selectedService}
        onTabChange={onSelectService}
      />

      <AdminStatsGrid
        stats={cards}
        columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        className="mb-6"
      />
    </div>
  );
};

export default memo(PaymentStatsCards);
