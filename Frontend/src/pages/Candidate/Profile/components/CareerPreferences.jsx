import {
  Briefcase,
  Search,
  Layers3,
  MapPin,
  Move,
  Monitor,
  CalendarDays,
  Clock3,
  Plane,
} from "lucide-react";
import CandidateProfileSection from "./CandidateProfileSection";
import ProfileFieldIcon from "./ProfileFieldIcon";

const PreferenceColumn = ({ items }) => (
  <div className="space-y-3.5 sm:space-y-4.5">
    {items.map((item) => (
      <div key={item.label} className="flex items-start gap-2 sm:gap-3 min-w-0">
        <ProfileFieldIcon icon={item.icon} mobileSize={16} desktopSize={19} className="text-gray-400" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] sm:text-[12px] text-gray-400">{item.label}</p>
          <p className="mt-0.5 text-[12px] sm:text-[14px] font-semibold text-[#334155] break-words">
            {item.value}
          </p>
        </div>
      </div>
    ))}
  </div>
);

const CareerPreferences = ({ profileData }) => {
  const preferences = profileData?.preferences || {};

  const leftColumn = [
    {
      icon: Search,
      label: "Looking For",
      value: preferences.preferredJobTypes?.join(', ') || "NA",
    },
    {
      icon: Layers3,
      label: "Preferred Domain",
      value: preferences.preferredDomains?.join(', ') || "NA",
    },
    {
      icon: MapPin,
      label: "Preferred Cities",
      value: preferences.preferredLocations?.join(', ') || "NA",
    },
    {
      icon: Move,
      label: "Relocation",
      value: preferences.willingToRelocate ? "Yes, I am open to relocate" : "No",
    },
  ];

  const rightColumn = [
    {
      icon: Briefcase,
      label: "Open to Work",
      value: preferences.openToWork === false ? "Not now" : "Yes, I'm open",
    },
    {
      icon: Monitor,
      label: "Preferred Work Mode",
      value: preferences.workMode || "NA",
    },
    {
      icon: CalendarDays,
      label: "Availability to Join",
      value: preferences.availabilityToJoin || "NA",
    },
    {
      icon: Plane,
      label: "Ready to Relocate",
      value: preferences.willingToRelocate ? "Yes" : "No",
    },
  ];

  return (
    <CandidateProfileSection
      title="Career Preferences"
      icon={Briefcase}
      editPath="/career-preferences"
    >
      {/* Content */}
      <div className="grid grid-cols-2 gap-x-3 sm:gap-x-6 lg:gap-x-16 gap-y-3.5 sm:gap-y-5 px-3 sm:px-6 py-3.5 sm:py-5">
        <PreferenceColumn items={leftColumn} />
        <PreferenceColumn items={rightColumn} />
      </div>
    </CandidateProfileSection>
  );
};

export default CareerPreferences;