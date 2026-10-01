import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import RecruiterDetails from "./components/RecruiterDetails";
import CompanyDetails from "./components/CompanyDetails";
import Loader from "../../../components/Common_ui/Loader/Loader";

import recruiterProfileData from "./recruiterProfileData";
import {
  recruiterProfile,
  getCompanyDetails,
  getMyCompany,
  getCompanyById,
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
        setLoading(true); // Start loading
        
        // Check localStorage for cached data first
        const cachedRecruiterData = localStorage.getItem(
          "recruiterProfileData",
        );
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

          console.log("Parsed recruiter details:", recruiterDetails);
          console.log("Parsed company details:", companyDetails);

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
            },
            companyDetails: {
              organizationName: companyDetails.organizationName || "",
              officeEmail: companyDetails.officialEmail || companyDetails.officeEmail || "",
              logo: companyDetails.logo || null,
              companyDescription: companyDetails.companyDescription || "",
              contactNo: companyDetails.contactNumber || companyDetails.contactNo || "",
              location: companyDetails.location || "",
              linkedin: companyDetails.linkedin || "",
              instagram: companyDetails.instagram || "",
              twitter: companyDetails.twitter || "",
              facebook: companyDetails.facebook || "",
              websiteUrl: companyDetails.website || companyDetails.websiteUrl || "",
              companyRegistrationDate: formatDate(
                companyDetails.registrationDate,
              ),
              industry: companyDetails.industry || "",
            },
          };

          console.log("Setting profile data with mapped data:", mappedData);
          setProfileData(mappedData);
        }

        // Fetch both recruiter and company data from APIs
        const [recruiterResponse, myCompanyResponse] = await Promise.all([
          recruiterProfile(),
          getMyCompany(),
        ]);

        console.log("API Recruiter Response:", recruiterResponse);
        console.log("API My Company Response:", myCompanyResponse);

        let recruiterData = {};
        let companyData = {};

        // Process recruiter profile response
        if (recruiterResponse.success && recruiterResponse.data?.data) {
          const apiData = recruiterResponse.data.data;
          
          console.log("🔍 Raw API Data:", apiData);
          console.log("🔍 Available fields:", Object.keys(apiData));
          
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
          };
          
          console.log("✅ Mapped recruiter data from API:", recruiterData);
          console.log("✅ Data that will be displayed:");
          console.log("  - First Name:", recruiterData.firstName || "—");
          console.log("  - Last Name:", recruiterData.lastName || "—");
          console.log("  - Company Name:", recruiterData.companyName || "—");
        }

        // Process company details response
        if (myCompanyResponse.success && myCompanyResponse.data?.data) {
          const apiData = myCompanyResponse.data.data;
          
          console.log("Company API Response:", apiData);
          
          // Extract company from companies array
          if (apiData.companies && apiData.companies.length > 0) {
            const company = apiData.companies[0];
            
            console.log("Company Data from API:", company);
            
            // Use API data and merge with existing data from localStorage/cache
            // Priority: API data > existing cached data
            companyData = {
              organizationName: company.organizationName || "",
              logo: company.logo || null, // Logo from API
              industry: company.industry || "",
              verificationStatus: company.verificationStatus || "",
              // Keep other fields empty - they will be filled from localStorage if available
              officeEmail: "",
              companyDescription: "",
              contactNo: "",
              location: "",
              linkedin: "",
              instagram: "",
              twitter: "",
              facebook: "",
              websiteUrl: "",
              companyRegistrationDate: "",
            };
            
            console.log("Mapped Company Data:", companyData);
          }
        }

        // Merge API data with cached localStorage data
        // This ensures we show localStorage fields if API doesn't have them
        setProfileData((prevData) => ({
          recruiterDetails:
            Object.keys(recruiterData).length > 0
              ? recruiterData
              : prevData.recruiterDetails,
          companyDetails:
            Object.keys(companyData).length > 0
              ? {
                  // Merge: use API data first, then fall back to previous data
                  organizationName: companyData.organizationName || prevData.companyDetails.organizationName,
                  logo: companyData.logo || prevData.companyDetails.logo,
                  industry: companyData.industry || prevData.companyDetails.industry,
                  // Use localStorage for fields not in API
                  officeEmail: prevData.companyDetails.officeEmail,
                  companyDescription: prevData.companyDetails.companyDescription,
                  contactNo: prevData.companyDetails.contactNo,
                  location: prevData.companyDetails.location,
                  linkedin: prevData.companyDetails.linkedin,
                  instagram: prevData.companyDetails.instagram,
                  twitter: prevData.companyDetails.twitter,
                  facebook: prevData.companyDetails.facebook,
                  websiteUrl: prevData.companyDetails.websiteUrl,
                  companyRegistrationDate: prevData.companyDetails.companyRegistrationDate,
                  verificationStatus: companyData.verificationStatus,
                }
              : prevData.companyDetails,
        }));
      } catch (error) {
        console.error("Error fetching profile:", error);
        // Keep existing data on error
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

  return (
    <div className="w-full flex flex-col gap-6 max-w-[1200px] mx-auto pb-8">
      {/* Page Header */}
      <div>
        <h1 className="text-[#0F172A] font-bold text-[24px] leading-8">
          Recruiter Profile
        </h1>
        <p className="mt-1 text-[14px] text-[#64748B]">
          Manage your personal, organisational, and hiring information in one
          place.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="flex justify-center items-center py-16">
          <Loader size="large" text="Loading recruiter profile..." />
        </div>
      ) : (
        /* Card Sections */
        <div className="space-y-6">
          <RecruiterDetails
            data={profileData.recruiterDetails}
            onEdit={handleEditRecruiterDetails}
          />

          <CompanyDetails
            data={profileData.companyDetails}
            onEdit={handleEditCompanyDetails}
          />
        </div>
      )}
    </div>
  );
};

export default RecruiterProfile;
