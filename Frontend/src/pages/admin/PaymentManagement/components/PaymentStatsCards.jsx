import React, { memo } from "react";
import { AdminFilterTabs, AdminStatsGrid } from "../../../../components/admin/common";
import {
  paymentKpiStats,
  serviceFilters,
} from "../data/mockPaymentData";

const CARD_STYLES = {
  total_collected: "text-blue-600",
  successful_payments: "text-emerald-600",
  todays_collection: "text-amber-500",
  this_month: "text-indigo-600",
};

const PaymentStatsCards = ({
  stats = paymentKpiStats,
  selectedService = "All",
  onSelectService,
}) => {
  const cards = [
    {
      id: "total_collected",
      title: "Total Collected",
      value: stats.totalCollected,
      valColor: CARD_STYLES.total_collected,
    },
    {
      id: "successful_payments",
      title: "Successful Payments",
      value: stats.successfulPayments,
      valColor: CARD_STYLES.successful_payments,
    },
    {
      id: "todays_collection",
      title: "Today's Collection",
      value: stats.todaysCollection,
      valColor: CARD_STYLES.todays_collection,
    },
    {
      id: "this_month",
      title: "This Month",
      value: stats.thisMonth,
      valColor: CARD_STYLES.this_month,
    },
  ];

  return (
    <div className="space-y-4 font-['Inter',sans-serif]">
      {/* Service Filter Pills */}
      <AdminFilterTabs
        tabs={serviceFilters}
        activeTab={selectedService}
        onTabChange={onSelectService}
      />

      {/* Top 4 KPI Summary Stat Cards */}
      <AdminStatsGrid
        stats={cards}
        columns="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        className="mb-6"
      />
    </div>
  );
};

export default memo(PaymentStatsCards);
