import React from "react";
import ViewProfileModal from "../../CorporateLaunchpad/components/ViewProfileModal";

const ENROLLMENT_STATUS_OPTIONS = [
  { label: "Pending", value: "Pending", bg: "bg-[#FFF7ED]", border: "border-[#FDBA74]", text: "text-[#EA580C]" },
  { label: "Completed", value: "Completed", bg: "bg-[#ECFDF5]", border: "border-[#86EFAC]", text: "text-[#16A34A]" },
  { label: "Running", value: "Running", bg: "bg-[#EFF6FF]", border: "border-[#93C5FD]", text: "text-[#2563EB]" },
];

export default function EnrollProfileModal(props) {
  return (
    <ViewProfileModal
      {...props}
      title="Candidate Details"
      statusOptions={ENROLLMENT_STATUS_OPTIONS}
    />
  );
}
