
import OpportunityCard from "../OpportunityCard/OpportunityCard";

export default function InternshipCard({ internship, onClick, type = "internship" }) {
  return (
    <OpportunityCard
      opportunity={internship}
      // type={isJob ? "job" : "internship"}
      onClick={onClick}
    />
  );
}
