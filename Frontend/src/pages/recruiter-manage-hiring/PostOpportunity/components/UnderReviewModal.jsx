import BaseUnderReviewModal from "../../../recruiter/PostOpportunity/components/UnderReviewModal";

export default function UnderReviewModal(props) {
  return (
    <BaseUnderReviewModal
      dashboardPath="/premium-hr-recruiter/dashboard"
      viewPostingPath="/premium-hr-recruiter/dashboard"
      {...props}
    />
  );
}
