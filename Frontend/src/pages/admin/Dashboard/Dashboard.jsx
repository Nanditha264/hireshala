

import React, { memo } from "react";
import WelcomeBanner from "./components/WelcomeBanner";
import TotalCards from "./components/TotalCards";
import PendingVerification from "./components/PendingVerification";
import RevenueDistribution from "./components/RevenueDistribution";
import SupportTickets from "./components/SupportTickets";
import EnrollmentAnalytics from "./components/EnrollmentAnalytics";
import QuickActions from "./components/QuickActions";
import NewUsersToday from "./components/NewUsersToday";

const Dashboard = () => {
  return (
    <div className="space-y-6 font-['Inter',sans-serif]">
      {/* 1. Welcome Header Banner */}
      <WelcomeBanner />

      {/* 2. Top Metric KPI Cards */}
      <TotalCards />

      {/* 3. Pending Verification Section */}
      <PendingVerification />

      {/* 4. Analytics & Tickets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="flex flex-col gap-5">
          <RevenueDistribution />
          <SupportTickets />
        </div>
        <div className="w-full">
          <EnrollmentAnalytics />
        </div>
      </div>

      {/* 5. Quick Actions & New Users Today */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2">
          <QuickActions />
        </div>
        <div className="lg:col-span-1">
          <NewUsersToday />
        </div>
      </div>
    </div>
  );
};

export default memo(Dashboard);