import { useLocation } from "react-router-dom";
import BaseListingsTable from "../../recruiter/PostOpportunity/ListingsTable";
import { getRecruiterBasePath } from "../../../utils/helper/recruiterBasePath";

export default function ListingsTable(props) {
  const location = useLocation();
  const basePath = getRecruiterBasePath(location.pathname);

  return (
    <BaseListingsTable
      newOpportunityPath={`${basePath}/post-job`}
      listingDetailsPath={`${basePath}/jobs/details`}
      {...props}
    />
  );
}
