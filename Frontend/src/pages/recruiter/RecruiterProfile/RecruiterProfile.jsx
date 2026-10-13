import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";

import RecruiterHeroCard from "./components/RecruiterHeroCard";
import RecruiterDetails from "./components/RecruiterDetails";
import IdentityVerificationCard from "./components/IdentityVerificationCard";
import ProfileVerificationCard from "./components/ProfileVerificationCard";
import CompanyDetails from "./components/CompanyDetails";
import AccountDetailsCard from "./components/AccountDetailsCard";
import NeedHelpCard from "./components/NeedHelpCard";
import Loader from "../../../components/Common_ui/Loader/Loader";

import recruiterProfileData from "./recruiterProfileData";
import {
  recruiterProfile,
  getMyCompany,
} from "../../../services/recuriter/recruiter-profile";
import { formatDateStr } from "../../../utils/helper/detailsDataHelper";
import { RecruiterPageHeader } from "../common";

const mapRecruiterDetails = (data = {}) => ({
  firstName: data.firstName || "",
  lastName: data.lastName || "",
  personalEmailId: data.personalEmail || data.personalEmailId || data.email || "",
  contactNo: data.contactNo || data.contactNumber || "",
  whatsappNo: data.whatsappNo || data.whatsappNumber || "",
  linkedinUrl: data.linkedinUrl || data.linkedInUrl || "",
  companyName: data.companyName || "",
  companyEmailId: data.companyEmail || data.corporateEmail || data.companyEmailId || "",
  designation: data.designation || "",
  employeeId: data.employeeId || "",
  joiningDate: formatDateStr(data.joiningDate) || "",
  location: data.workLocation || data.location || "",
  idProofType: data.idProofType || data.governmentIdType || "",
  idNumber: data.idNumber || "",
});

const mapCompanyDetails = (data = {}) => ({
  organizationName: data.organizationName || data.companyName || "",
  officeEmail: data.officialEmail || data.officeEmail || data.companyEmail || data.email || "",
  logo: data.logo || data.logoUrl || null,
  companyDescription: data.companyDescription || data.description || "",
  contactNo: data.contactNumber || data.contactNo || "",
  whatsappNo: data.whatsappNumber || data.whatsappNo || "",
  location: data.headquartersLocation || data.location || data.address || "",
  linkedin: data.linkedin || data.linkedinUrl || "",
  instagram: data.instagram || data.instagramUrl || "",
  twitter: data.twitter || data.twitterUrl || "",
  facebook: data.facebook || data.facebookUrl || "",
  websiteUrl: data.website || data.websiteUrl || "",
  registrationNumber: data.registrationNumber || data.cinNumber || "",
  companyRegistrationDate: formatDateStr(data.registrationDate || data.companyRegistrationDate) || "",
  cinNumber: data.cinNumber || "",
  yearFounded: data.yearFounded || data.foundedYear || "",
  companySize: data.companySize || data.numberOfEmployees || "",
  industry: data.industry || data.domain || "",
  verificationStatus: data.verificationStatus || "Under Review",
});

const RecruiterProfile = () => {
  const [profileData, setProfileData] = useState(recruiterProfileData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setError(null);
        setLoading(true);

        // Safe JSON parsing helper
        const safeParse = (str) => {
          try {
            return str ? JSON.parse(str) : null;
          } catch {
            return null;
          }
        };

        // Check localStorage for cached data first
        const cachedRecruiterData = safeParse(localStorage.getItem("recruiterProfileData"));
        const cachedCompanyData = safeParse(localStorage.getItem("companyInfoData"));
        const cachedUserData = safeParse(localStorage.getItem("user"));

        const hasCached = Boolean(cachedRecruiterData || cachedCompanyData || cachedUserData);

        // If we have cached data, use it immediately
        if (hasCached) {
          const recruiterDetails = cachedRecruiterData || cachedUserData || {};
          const companyDetails = cachedCompanyData || {};

          setProfileData((prev) => ({
            recruiterDetails: {
              ...prev.recruiterDetails,
              ...mapRecruiterDetails(recruiterDetails),
            },
            companyDetails: {
              ...prev.companyDetails,
              ...mapCompanyDetails(companyDetails),
            },
          }));
        }

        // Fetch both recruiter and company data from APIs
        const [recruiterResponse, myCompanyResponse] = await Promise.allSettled([
          recruiterProfile(),
          getMyCompany(),
        ]);

        let recruiterData = null;
        let companyData = null;

        // Process recruiter profile response
        if (recruiterResponse.status === "fulfilled" && recruiterResponse.value?.success) {
          const raw =
            recruiterResponse.value.data?.data?.recruiter ||
            recruiterResponse.value.data?.data ||
            recruiterResponse.value.data?.recruiter ||
            recruiterResponse.value.data;
          if (raw && typeof raw === "object") {
            recruiterData = mapRecruiterDetails(raw);
          }
        }

        // Process company details response
        if (myCompanyResponse.status === "fulfilled" && myCompanyResponse.value?.success) {
          const rawComp =
            myCompanyResponse.value.data?.data ||
            myCompanyResponse.value.data;
          let target = null;
          if (Array.isArray(rawComp)) {
            target = rawComp[0];
          } else if (rawComp && Array.isArray(rawComp.companies)) {
            target = rawComp.companies[0];
          } else if (rawComp && typeof rawComp === "object") {
            target = rawComp;
          }
          if (target) {
            companyData = mapCompanyDetails(target);
          }
        }

        // Merge non-empty API fields into state
        setProfileData((prevData) => {
          const cleanRecruiter = recruiterData
            ? Object.fromEntries(Object.entries(recruiterData).filter(([_, v]) => Boolean(v)))
            : {};
          const cleanCompany = companyData
            ? Object.fromEntries(Object.entries(companyData).filter(([_, v]) => Boolean(v)))
            : {};

          return {
            recruiterDetails: { ...prevData.recruiterDetails, ...cleanRecruiter },
            companyDetails: { ...prevData.companyDetails, ...cleanCompany },
          };
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Could not fetch latest data. Showing cached information.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleEditRecruiterDetails = () => {
    navigate("/recruiter/info");
  };

  const handleEditCompanyDetails = () => {
    navigate("/recruiter/company-info");
  };

  const handleHelpSupport = () => {
    navigate("/recruiter/help-support");
    window.scrollTo(0, 0);
    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.scrollTop = 0;
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 max-w-[1240px] mx-auto pb-10">
      {/* Page Header */}
      <RecruiterPageHeader
        title="My Profile"
        subtitle="View and manage your recruiter account and company information."
        action={{
          onClick: handleEditRecruiterDetails,
          label: "Edit Profile",
          icon: Pencil,
        }}
      />

      {/* Error Message */}
      {error && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader size="large" text="Loading recruiter profile..." />
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {/* Top Hero Card */}
          <RecruiterHeroCard
            recruiterData={profileData.recruiterDetails}
            companyData={profileData.companyDetails}
            onEdit={handleEditRecruiterDetails}
          />

          {/* 2-Column Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column (Recruiter Details & Verification) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <RecruiterDetails
                data={profileData.recruiterDetails}
              />

              <IdentityVerificationCard
                data={profileData.recruiterDetails}
              />

              <ProfileVerificationCard />
            </div>

            {/* Right Column (Company Information & Account Details) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <CompanyDetails
                data={profileData.companyDetails}
                onEdit={handleEditCompanyDetails}
              />

              <AccountDetailsCard
                data={profileData.recruiterDetails}
              />

              <NeedHelpCard
                onHelpClick={handleHelpSupport}
              />
            </div>
          </div>

          {/* Bottom Footer Note */}
          <p className="text-center text-[11px] sm:text-xs text-slate-400 mt-4 leading-normal">
            HireShala Recruiter Portal · Keep your account information accurate and up to date.
          </p>
        </div>
      )}
    </div>
  );
};

export default RecruiterProfile;
