import { RecruiterFilters } from "../common";

const ApplicationFilters = ({
  searchTerm = "",
  onSearchChange,
  status = "All",
  setStatus,
  filterType = "All",
  setFilterType,
  position = "All",
  setPosition,
  positionOptions = [],
}) => {
  return (
    <RecruiterFilters
      searchTerm={searchTerm}
      onSearchChange={onSearchChange}
      searchPlaceholder="Search by name, role, email, skills or mobile number..."
      opportunityType={filterType}
      onOpportunityChange={setFilterType}
      position={position}
      onPositionChange={setPosition}
      positionOptions={positionOptions}
      status={status}
      onStatusChange={setStatus}
    />
  );
};

export default ApplicationFilters;
