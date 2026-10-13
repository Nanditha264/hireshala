import { Plus } from "lucide-react";
import { RecruiterPageHeader } from "../common";

const ApplicationHeader = ({
  title = "Applications",
  subtitle = "Review and manage candidates who applied to your opportunities.",
}) => {
  return (
    <RecruiterPageHeader
      title={title}
      subtitle={subtitle}
      action={{
        to: "/recruiter/post-job",
        label: "Post Opportunity",
        icon: Plus,
      }}
    />
  );
};

export { ApplicationHeader };
export default ApplicationHeader;
