import { useLocation } from "react-router-dom";
import { Plus } from "lucide-react";
import { getRecruiterBasePath } from "../../../utils/helper/recruiterBasePath";
import { RecruiterPageHeader } from "../common";

const ApplicationHeader = ({
  title = "Applications",
  subtitle = "Review and manage candidates who applied to your opportunities.",
}) => {
  const location = useLocation();
  const basePath = getRecruiterBasePath(location.pathname);
  return (
    <RecruiterPageHeader
      title={title}
      subtitle={subtitle}
      action={{
        to: `${basePath}/post-job`,
        label: "Post Opportunity",
        icon: Plus,
      }}
    />
  );
};

export { ApplicationHeader };
export default ApplicationHeader;
