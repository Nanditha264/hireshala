import { memo } from "react";
import OverviewAndRevenueSection from "./components/OverviewAndRevenueSection";
import JobsVacanciesUsersSection from "./components/JobsVacanciesUsersSection";
import OperationsMonitoringSection from "./components/OperationsMonitoringSection";

const Dashboard = () => {
  return (
    <div className="space-y-8 pb-4 text-slate-800">
      <OverviewAndRevenueSection />
      <JobsVacanciesUsersSection />
      <OperationsMonitoringSection />
    </div>
  );
};

export default memo(Dashboard);
