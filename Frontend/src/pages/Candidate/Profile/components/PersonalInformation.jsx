import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  VenusAndMars,
} from "lucide-react";
import CandidateProfileSection from "./CandidateProfileSection";
import ProfileFieldIcon from "./ProfileFieldIcon";

const PersonalInformation = ({ profileData }) => {
  const personal = profileData?.personal || {};
  const currentAddress = personal.currentAddress || {};

  const addressString = [
    currentAddress.addressLine1,
    currentAddress.city,
    currentAddress.state,
    currentAddress.pincode ? `- ${currentAddress.pincode}` : ""
  ].filter(Boolean).join(", ");

  const infoFields = [
    {
      label: "Full Name",
      value: `${profileData?.firstName || ""} ${profileData?.lastName || ""}`.trim() || "-",
      Icon: User,
    },
    {
      label: "Address",
      value: addressString || "-",
      Icon: MapPin,
    },
    {
      label: "Email Address",
      value: profileData?.email || "NA",
      Icon: Mail,
      breakAll: true,
    },
    {
      label: "Gender",
      value: personal?.gender || "NA",
      Icon: VenusAndMars,
    },
    {
      label: "Phone Number",
      value: personal?.contactNumber || "NA",
      Icon: Phone,
    },
    {
      label: "Whatsapp Number",
      value: personal?.whatsappNumber || "NA",
      Icon: Phone,
    },
    {
      label: "Date of Birth",
      value: personal?.dateOfBirth
        ? new Date(personal.dateOfBirth).toLocaleDateString("en-GB")
        : "-",
      Icon: Calendar,
    },
  ];

  return (
    <CandidateProfileSection
      title="Personal Information"
      icon={User}
      editPath="/personal-info"
      className="mb-4 sm:mb-6"
    >
      <div className="grid grid-cols-2 gap-y-3.5 sm:gap-y-5 gap-x-3 sm:gap-x-6 lg:gap-x-14 px-3 sm:px-6 py-3.5 sm:py-5">
        {infoFields.map(({ label, value, Icon, breakAll }) => (
          <div key={label} className="flex items-start gap-2 sm:gap-3 min-w-0">
            <ProfileFieldIcon icon={Icon} mobileSize={16} desktopSize={18} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] sm:text-[12px] text-[#64748B]">{label}</p>
              <h3
                className={`text-[12px] sm:text-[14px] font-semibold text-[#334155] mt-0.5 ${
                  breakAll ? "break-all" : "break-words"
                }`}
              >
                {value}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </CandidateProfileSection>
  );
};

export default PersonalInformation;
