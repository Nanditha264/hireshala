import React from "react";
import RevenueDistribution from "./RevenueDistribution";
import SupportTickets from "./SupportTickets";
import EnrollmentAnalytics from "./EnrollmentAnalytics";

const RES = () => {
  return (
    <div className="mt-10 flex w-full flex-col gap-5 lg:flex-row">
      {/* Left Section */}
      <div className="flex w-full flex-col gap-5 ">
        <RevenueDistribution />
        <SupportTickets />
      </div>

      {/* Right Section */}
      <div className="w-full ">
        <EnrollmentAnalytics />
      </div>
    </div>
  );
};

export default RES;