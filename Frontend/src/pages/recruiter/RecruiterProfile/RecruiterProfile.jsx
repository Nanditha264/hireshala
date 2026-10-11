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

        // Check localStorage for cached data first
        const cachedRecruiterData = localStorage.getItem("recruiterProfileData");
        const cachedCompanyData = localStorage.getItem("companyInfoData");

        // Helper function to format dates
        const formatDate = (dateString) => {
          if (!dateString) return "";
          const date = new Date(dateString);
          return date
            .toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
            })
            .replaceAll("/", "-");
        };

        // If we have cached data, use it immediately
        if (cachedRecruiterData || cachedCompanyData) {
          const recruiterDetails = cachedRecruiterData
            ? JSON.parse(cachedRecruiterData)
            : {};
          const companyDetails = cachedCompanyData
            ? JSON.parse(cachedCompanyData)
            : {};

          const mappedData = {
            recruiterDetails: {
              firstName: recruiterDetails.firstName || "",
              lastName: recruiterDetails.lastName || "",
              personalEmailId: recruiterDetails.personalEmail || "",
              contactNo: recruiterDetails.contactNo || "",
              whatsappNo: recruiterDetails.whatsappNo || "",
              linkedinUrl: recruiterDetails.linkedInUrl || "",
              companyName: recruiterDetails.companyName || "",
              companyEmailId: recruiterDetails.companyEmail || "",
              designation: recruiterDetails.designation || "",
              employeeId: recruiterDetails.employeeId || "",
              joiningDate: formatDate(recruiterDetails.joiningDate),
              idProofType: recruiterDetails.idProofType || "",
              idNumber: recruiterDetails.idNumber || "",
            },
            companyDetails: {
              organizationName: companyDetails.organizationName || "",
              officeEmail: companyDetails.officialEmail || companyDetails.officeEmail || "",
              logo: companyDetails.logo || null,
              companyDescription: companyDetails.companyDescription || "",
              contactNo: companyDetails.contactNumber || companyDetails.contactNo || "",
              whatsappNo: companyDetails.whatsappNo || "",
              location: companyDetails.location || "",
              linkedin: companyDetails.linkedin || "",
              instagram: companyDetails.instagram || "",
              twitter: companyDetails.twitter || "",
              facebook: companyDetails.facebook || "",
              websiteUrl: companyDetails.website || companyDetails.websiteUrl || "",
              companyRegistrationDate: formatDate(companyDetails.registrationDate),
              cinNumber: companyDetails.cinNumber || "",
              yearFounded: companyDetails.yearFounded || "",
              companySize: companyDetails.companySize || "",
              industry: companyDetails.industry || "",
            },
          };

          setProfileData(mappedData);
        }

        // Fetch both recruiter and company data from APIs
        const [recruiterResponse, myCompanyResponse] = await Promise.all([
          recruiterProfile(),
          getMyCompany(),
        ]);

        let recruiterData = {};
        let companyData = {};

        // Process recruiter profile response
        if (recruiterResponse.success && recruiterResponse.data?.data) {
          const apiData = recruiterResponse.data.data;

          recruiterData = {
            firstName: apiData.firstName || "",
            lastName: apiData.lastName || "",
            personalEmailId: apiData.personalEmail || apiData.email || "",
            contactNo: apiData.contactNumber || apiData.contactNo || "",
            whatsappNo: apiData.whatsappNumber || apiData.whatsappNo || "",
            linkedinUrl: apiData.linkedinUrl || apiData.linkedInUrl || "",
            companyName: apiData.companyName || "",
            companyEmailId: apiData.companyEmail || apiData.corporateEmail || "",
            designation: apiData.designation || "",
            employeeId: apiData.employeeId || "",
            joiningDate: formatDate(apiData.joiningDate),
            idProofType: apiData.idProofType || "",
            idNumber: apiData.idNumber || "",
          };
        }

        // Process company details response
        if (myCompanyResponse.success && myCompanyResponse.data?.data) {
          const apiData = myCompanyResponse.data.data;

          if (apiData.companies && apiData.companies.length > 0) {
            const company = apiData.companies[0];

            companyData = {
              organizationName: company.organizationName || "",
              logo: company.logo || null,
              industry: company.industry || "",
              verificationStatus: company.verificationStatus || "",
              officeEmail: company.officialEmail || company.officeEmail || "",
              companyDescription: company.companyDescription || "",
              contactNo: company.contactNumber || company.contactNo || "",
              whatsappNo: company.whatsappNumber || company.whatsappNo || "",
              location: company.location || "",
              linkedin: company.linkedin || "",
              instagram: company.instagram || "",
              twitter: company.twitter || "",
              facebook: company.facebook || "",
              websiteUrl: company.website || company.websiteUrl || "",
              companyRegistrationDate: formatDate(company.registrationDate),
              cinNumber: company.cinNumber || "",
              yearFounded: company.yearFounded || "",
              companySize: company.companySize || "",
            };
          }
        }

        // Merge API data with cached localStorage data
        setProfileData((prevData) => ({
          recruiterDetails:
            Object.keys(recruiterData).length > 0
              ? recruiterData
              : prevData.recruiterDetails,
          companyDetails:
            Object.keys(companyData).length > 0
              ? {
                  organizationName: companyData.organizationName || prevData.companyDetails.organizationName,
                  logo: companyData.logo || prevData.companyDetails.logo,
                  industry: companyData.industry || prevData.companyDetails.industry,
                  officeEmail: companyData.officeEmail || prevData.companyDetails.officeEmail,
                  companyDescription: companyData.companyDescription || prevData.companyDetails.companyDescription,
                  contactNo: companyData.contactNo || prevData.companyDetails.contactNo,
                  whatsappNo: companyData.whatsappNo || prevData.companyDetails.whatsappNo,
                  location: companyData.location || prevData.companyDetails.location,
                  linkedin: companyData.linkedin || prevData.companyDetails.linkedin,
                  instagram: companyData.instagram || prevData.companyDetails.instagram,
                  twitter: companyData.twitter || prevData.companyDetails.twitter,
                  facebook: companyData.facebook || prevData.companyDetails.facebook,
                  websiteUrl: companyData.websiteUrl || prevData.companyDetails.websiteUrl,
                  companyRegistrationDate: companyData.companyRegistrationDate || prevData.companyDetails.companyRegistrationDate,
                  cinNumber: companyData.cinNumber || prevData.companyDetails.cinNumber,
                  yearFounded: companyData.yearFounded || prevData.companyDetails.yearFounded,
                  companySize: companyData.companySize || prevData.companyDetails.companySize,
                  verificationStatus: companyData.verificationStatus || prevData.companyDetails.verificationStatus,
                }
              : prevData.companyDetails,
        }));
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            My Profile
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
            View and manage your recruiter account and company information.
          </p>
        </div>

        <button
          type="button"
          onClick={handleEditRecruiterDetails}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#0D5BEB] hover:bg-[#0B4FCB] text-white rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer self-start sm:self-auto shadow-sm"
        >
          <Pencil size={14} />
          <span>Edit Profile</span>
        </button>
      </div>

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
