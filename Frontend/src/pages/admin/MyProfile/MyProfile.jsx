import React from "react";
import PersonalInfoCard from "./components/PersonalInfoCard";
import PlatformOverviewCard from "./components/PlatformOverviewCard";
import ProfessionalSummaryCard from "./components/ProfessionalSummaryCard";
import AccessLevelCard from "./components/AccessLevelCard";
import AccountSecurityCard from "./components/AccountSecurityCard";

const MyProfile = () => {
    return (
        <div className="space-y-6 max-w-[1400px] mx-auto pb-10">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#002B70] tracking-tight leading-tight">
                    My Profile
                </h1>
                <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-medium">
                    Manage your personal, academic, and career information in one place.
                </p>
            </div>

            {/* TOP SECTION: Personal Information Card */}
            <PersonalInfoCard />

            {/* BOTTOM SECTION: 2 Column Grid (Left 65%, Right 35%) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* LEFT COLUMN */}
                <div className="lg:col-span-7 xl:col-span-8 space-y-6">
                    {/* Platform Overview Card */}
                    <PlatformOverviewCard />

                    {/* Professional Summary Card */}
                    <ProfessionalSummaryCard />
                </div>

                {/* RIGHT COLUMN */}
                <div className="lg:col-span-5 xl:col-span-4 space-y-6">
                    {/* Access Level Card */}
                    <AccessLevelCard />

                    {/* Account Security Card */}
                    <AccountSecurityCard />
                </div>
            </div>
        </div>
    );
};

export default MyProfile;
