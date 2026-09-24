import React from "react";
import OpportunityCard from "../OpportunityCard/OpportunityCard";

export default function InternshipCard({ internship, onClick, type = "internship" }) {
  const isJob = type === "job" || internship?.type === "Job" || internship?.applicationType === "JOB";
  return (
    <OpportunityCard
      opportunity={internship}
      type={isJob ? "job" : "internship"}
      onClick={onClick}
    />
  );
}
