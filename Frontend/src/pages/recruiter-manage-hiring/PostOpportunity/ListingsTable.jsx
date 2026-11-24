import BaseListingsTable from "../../recruiter/PostOpportunity/ListingsTable";

export default function ListingsTable(props) {
  return (
    <BaseListingsTable
      newOpportunityPath="/premium-hr-recruiter/job-post"
      listingDetailsPath="/premium-hr-recruiter/jobs/details"
      {...props}
    />
  );
}
