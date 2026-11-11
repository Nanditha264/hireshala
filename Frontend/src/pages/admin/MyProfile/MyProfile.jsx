import { AdminPageHeader } from "../../../components/admin/common";
import PersonalInfoCard from "./components/PersonalInfoCard";
import PlatformOverviewCard from "./components/PlatformOverviewCard";
import ProfessionalSummaryCard from "./components/ProfessionalSummaryCard";
import AccessLevelCard from "./components/AccessLevelCard";
import AccountSecurityCard from "./components/AccountSecurityCard";

const MyProfile = () => {
    return (
        <div className="space-y-6 max-w-[1400px] mx-auto pb-10">
            {/* Page Header */}
            <AdminPageHeader
                variant="plain"
                title="My Profile"
                subtitle="Manage your personal, academic, and career information in one place."
            />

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
