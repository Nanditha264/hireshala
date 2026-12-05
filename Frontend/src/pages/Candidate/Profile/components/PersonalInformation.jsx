import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  VenusAndMars,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import CandidateProfileSection from "./CandidateProfileSection";
import ProfileFieldIcon from "./ProfileFieldIcon";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";

const PersonalInformation = ({ profileData, onEditEmail }) => {
  const personal = profileData?.personal || {};
  const currentAddress = personal.currentAddress || {};
  const permanentAddress = personal.permanentAddress || {};

  const currentAddressString = [
    currentAddress.addressLine1,
    currentAddress.city,
    currentAddress.state,
    currentAddress.pincode ? `- ${currentAddress.pincode}` : ""
  ].filter(Boolean).join(", ");

  const permAddressData = permanentAddress.address || permanentAddress;
  const permAddressString = permanentAddress.sameAsCurrent
    ? "Same as Current Address"
    : [
        permAddressData.addressLine1,
        permAddressData.city,
        permAddressData.state,
        permAddressData.pincode ? `- ${permAddressData.pincode}` : ""
      ].filter(Boolean).join(", ") || (currentAddressString ? "Same as Current Address" : "-");

  const formattedDob = personal?.dateOfBirth
    ? new Date(personal.dateOfBirth).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "-";

  const candidateId =
    profileData?.uniqueId ||
    profileData?.studentId ||
    tokenStorage.getCandidateUniqueId() ||
    (profileData?._id ? `HRS${String(profileData._id).slice(-5).toUpperCase()}` : "") ||
    "-";

  const infoFields = [
    {
      label: "Student ID",
      value: candidateId,
      Icon: ShieldCheck,
      highlight: true,
    },
    {
      label: "Full Name",
      value: `${profileData?.firstName || ""} ${profileData?.lastName || ""}`.trim() || "-",
      Icon: User,
    },
    {
      label: "Email Address",
      value: profileData?.email || "-",
      Icon: Mail,
      breakAll: true,
    },
    {
      label: "Phone Number",
      value: personal?.contactNumber || "-",
      Icon: Phone,
    },
    {
      label: "Whatsapp Number",
      value: personal?.whatsappNumber || "-",
      Icon: MessageSquare,
    },
    {
      label: "Gender",
      value: personal?.gender || "-",
      Icon: VenusAndMars,
    },
    {
      label: "Date of Birth",
      value: formattedDob,
      Icon: Calendar,
    },
    {
      label: "Current Address",
      value: currentAddressString || "-",
      Icon: MapPin,
    },
    {
      label: "Permanent Address",
      value: permAddressString || "-",
      Icon: MapPin,
    },
  ];

  return (
    <CandidateProfileSection
      title="Personal Information"
      icon={User}
      editPath="/personal-info"
      className="mb-4 sm:mb-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 sm:gap-y-5 gap-x-3 sm:gap-x-6 lg:gap-x-14 px-3 sm:px-6 py-3.5 sm:py-5">
        {infoFields.map(({ label, value, Icon, breakAll }) => (
          <div key={label} className="flex items-start gap-2 sm:gap-3 min-w-0">
            <ProfileFieldIcon icon={Icon} mobileSize={16} desktopSize={18} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] sm:text-[12px] text-[#64748B]">{label}</p>
                {label === "Email Address" && onEditEmail && (
                  <button
                    type="button"
                    onClick={onEditEmail}
                    className="text-[11px] sm:text-[12px] font-semibold text-[#2563EB] hover:underline cursor-pointer shrink-0"
                  >
                    Change Email
                  </button>
                )}
              </div>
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
