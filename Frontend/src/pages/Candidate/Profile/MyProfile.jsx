import { useEffect, useState } from "react";

import ProfileHeader from "./components/ProfileHeader";
import PersonalInformation from "./components/PersonalInformation";
import AcademicDetails from "./components/AcademicDetails";
import ProfessionalSummary from "./components/ProfessionalSummary";
import CareerPreferences from "./components/CareerPreferences";
import ResumeSection from "./components/ResumeSection";

import { getCandidateProfile } from "../../../services/candidate/candidateServices";
import { tokenStorage } from "../../../utils/helper/tokenStorage";
import CandidateUpdateEmailModal from "../../auth/UpdateEmail/CandidateUpdateEmailModal";

const MyProfile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const result = await getCandidateProfile();

        if (result?.success) {
          // The API response wraps the candidate object in a `data` field
          const candidateObj = result.data?.data || result.data || {};
          
          // Safe fallback for email, firstName, and lastName without direct object mutation
          const email =
            candidateObj.email ||
            candidateObj.userId?.email ||
            tokenStorage.getCandidateEmail() ||
            tokenStorage.getUserEmail() ||
            "";
          const firstName = candidateObj.firstName || tokenStorage.getCandidateFirstName() || "";
          const lastName = candidateObj.lastName || tokenStorage.getCandidateLastName() || "";

          setProfileData({
            ...candidateObj,
            email,
            firstName,
            lastName,
          });
        }
      } catch (error) {
        console.error("Failed to fetch candidate profile:", error);
      } finally {
        setLoading(false);
      }
    };

    void fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-[#F4F8FA]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium text-slate-600">Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#F4F8FA] py-3 px-3 sm:py-6 sm:px-6 lg:px-[48px] flex flex-col items-center font-inter text-slate-800">
      <div className="w-full max-w-[1062px] mx-auto">
        <ProfileHeader profileData={profileData} />

        <div className="space-y-3 sm:space-y-6 mt-2.5 sm:mt-4 w-full">
          <PersonalInformation
            profileData={profileData}
            onEditEmail={() => setIsEmailModalOpen(true)}
          />
          <AcademicDetails profileData={profileData} />
          <ProfessionalSummary profileData={profileData} />
          <CareerPreferences profileData={profileData} />
          <ResumeSection profileData={profileData} />
        </div>
      </div>

      <CandidateUpdateEmailModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        currentUserEmail={profileData?.email}
        onEmailUpdated={(normalizedEmail) => {
          setProfileData((prev) =>
            prev ? { ...prev, email: normalizedEmail } : prev,
          );
        }}
      />
    </div>
  );
};

export default MyProfile;
