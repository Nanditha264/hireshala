import { UserRound } from "lucide-react";
import { ProfileSection, DetailItem } from "./ProfileSection";

const RecruiterDetails = ({ data, onEdit }) => {
  if (!data) return null;

  const linkedinValue =
    data.linkedinUrl === "https://linkedin.com/in/meera-nair"
      ? "—"
      : data.linkedinUrl;

  return (
    <ProfileSection
      title="Recruiter Details"
      icon={UserRound}
      onEdit={onEdit}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 md:gap-x-24 lg:gap-x-32 gap-y-6 sm:gap-y-7">
        <DetailItem label="First Name" value={data.firstName} />
        <DetailItem label="Last Name" value={data.lastName} />

        <DetailItem label="Personal Email ID" value={data.personalEmailId} />
        <DetailItem label="Contact No." value={data.contactNo} />

        <DetailItem label="WhatsApp No." value={data.whatsappNo} />
        <DetailItem label="LinkedIn URL" value={linkedinValue} />

        <DetailItem label="Company Name" value={data.companyName} />
        <DetailItem label="Company Email ID" value={data.companyEmailId} />

        <DetailItem label="Designation" value={data.designation} />
        <DetailItem label="Employee ID" value={data.employeeId} />

        <DetailItem label="Joining Date" value={data.joiningDate} />
      </div>
    </ProfileSection>
  );
};

export default RecruiterDetails;