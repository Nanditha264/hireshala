import { RecruiterStatsCards } from "../common";

const ApplicationStats = ({
  stats,
  loading = false,
  activeStatus = "All",
  onStatusSelect,
}) => {
  const totalApplications = stats?.totalApplications ?? stats?.totalApplicant ?? stats?.total ?? 5;
  const appliedCount = stats?.applied ?? stats?.newApplicant ?? stats?.new ?? 2;
  const shortlistedCount = stats?.shortlisted ?? 1;
  const selectedCount = stats?.selected ?? stats?.hired ?? 1;

  const cards = [
    {
      id: "All",
      label: "Total Applications",
      value: totalApplications,
    },
    {
      id: "Pending Interview",
      label: "Pending Interview",
      value: appliedCount,
    },
    {
      id: "Shortlisted",
      label: "Shortlisted",
      value: shortlistedCount,
    },
    {
      id: "Selected",
      label: "Selected",
      value: selectedCount,
    },
  ];

  return (
    <RecruiterStatsCards
      cards={cards}
      loading={loading}
      activeId={activeStatus}
      onSelect={onStatusSelect}
      gridColsClass="grid-cols-2 lg:grid-cols-4"
    />
  );
};

export default ApplicationStats;
