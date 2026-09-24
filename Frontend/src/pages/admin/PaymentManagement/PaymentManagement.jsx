import React from "react";
import PaymentStatsCards from "./components/PaymentStatsCards";
import PaymentTable from "./components/PaymentTable";

const PaymentManagement = () => {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Mobile Title - Exact Figma Specs: Width 358px, Height 32px, Font Inter 700 24px, Line Height 32px, Color #002068 */}
      <h1 className="block sm:hidden w-full max-w-[358px] h-[32px] font-['Inter'] font-bold text-[24px] text-[#002068] tracking-[0px] leading-[32px] mb-2">
        Payment Management
      </h1>

      {/* Top Summary Stat Cards Grid (8 Cards - 2 Columns on Mobile) */}
      <PaymentStatsCards />

      {/* Main Payment Transactions Table Section */}
      <PaymentTable />
    </div>
  );
};

export default PaymentManagement;
