
import React, { memo } from "react";
import RecruiterHeader from "./components/RecruiterHeader";
import RecruiterStats from "./components/RecruiterStats";
import RecruiterTable from "./components/RecruiterTable";

const RecruiterManagement = () => {
  return (
    <div className="space-y-6 pb-12 font-['Inter',sans-serif]">
      <RecruiterHeader />
      <RecruiterStats />
      <RecruiterTable />
    </div>
  );
};

export default memo(RecruiterManagement);