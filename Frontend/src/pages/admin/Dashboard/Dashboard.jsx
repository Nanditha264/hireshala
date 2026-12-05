import { memo } from "react";
import OverviewAndRevenueSection from "./components/OverviewAndRevenueSection";
// import ModelWiseBusinessSection from "./components/ModelWiseBusinessSection";
import JobsVacanciesUsersSection from "./components/JobsVacanciesUsersSection";
import LiveVacanciesSection from "./components/LiveVacanciesSection";
import CandidateActivitySection from "./components/CandidateActivitySection";
import RecruiterCompanySection from "./components/RecruiterCompanySection";
import EnquiryManagementSection from "./components/EnquiryManagementSection";
import PendingActionsSection from "./components/PendingActionsSection";
import OperationsMonitoringSection from "./components/OperationsMonitoringSection";

const Dashboard = () => {
  return (
    <div className="space-y-8 pb-4 text-slate-800 font-['Inter',sans-serif] antialiased">
      <OverviewAndRevenueSection />
      {/* <ModelWiseBusinessSection /> */}
      <JobsVacanciesUsersSection />
      <LiveVacanciesSection />
      <CandidateActivitySection />
      <RecruiterCompanySection />
      <EnquiryManagementSection />
      <PendingActionsSection />
      <OperationsMonitoringSection />
    </div>
  );
};

export default memo(Dashboard);
