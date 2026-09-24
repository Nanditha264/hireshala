import React from "react";
import StudentStatsCards from "./components/StudentStatsCards";
import AccountOverviewCard from "./components/AccountOverviewCard";
import StudentAccountTable from "./components/StudentAccountTable";

const StudentAccountStatus = () => {
    return (
        <div className="space-y-4 sm:space-y-6">
            <h1 className="block sm:hidden text-lg font-bold text-[#0F172A]">
                Student Account Status
            </h1>

            {/* Top 4 Summary Stat Cards */}
            <StudentStatsCards />

            {/* Middle Account Overview Card */}
            <AccountOverviewCard />

            {/* Bottom Search Bar, Student Data Table & Pagination */}
            <StudentAccountTable />
        </div>
    );
};

export default StudentAccountStatus;
