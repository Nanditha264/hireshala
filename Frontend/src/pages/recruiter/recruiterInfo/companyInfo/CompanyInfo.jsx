import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RecuriterNavbar from "../../Navbar/RecuriterNavbar";
import BackgroundDesign from "../recruiterInfo/BackgroundDesign";
import CompanyForm from "./CompanyForm";
import { CheckCircle2 } from "lucide-react";

/**
 * CompanyInfo Page Component
 * Renders the Company Information Onboarding Step matching Figma's "Register Your Company" design.
 */
const CompanyInfo = () => {
  const navigate = useNavigate();
  const [submittedData, setSubmittedData] = useState(null);

  const handleSuccess = (data) => {
    console.log("Company Information Submitted:", data);
    navigate("/recruiter/dashboard");
  };

  const handleCancel = () => {
    navigate("/recruiter/info");
  };

  return (
    <div className="min-h-screen flex flex-col font-inter relative bg-[#F2F5FC] text-[#101828] selection:bg-blue-100">
      {/* Recruiter Navbar */}
      <RecuriterNavbar />

      {/* Background Artwork imported from recruiterInfo */}
      <BackgroundDesign />

      {/* Main Content Card Container */}
      <main className="relative z-10 grow flex items-center justify-center mt-3 sm:mt-6 p-3 sm:p-6 lg:p-8">
        <div className="w-full max-w-[1150px] bg-white rounded-[18px] sm:rounded-[24px] border border-[#BFC6D1] shadow-[0px_4px_24px_rgba(16,24,40,0.06)] p-4 sm:p-10 md:p-12 transition-all">
          {submittedData ? (
            /* Success State */
            <div className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-xs">
                <CheckCircle2 size={36} />
              </div>
              <h2 className="text-2xl font-bold text-[#101828]">
                Company Registration Saved!
              </h2>
              <p className="text-[#475467] max-w-md mx-auto text-[15px]">
                Thank you! Details for <span className="font-semibold text-[#101828]">{submittedData.organizationName || "your company"}</span> have been submitted successfully.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedData(null)}
                className="mt-4 px-6 h-11 bg-[#0D5BEB] text-white rounded-lg font-semibold hover:bg-[#0B4FCB] transition cursor-pointer text-sm"
              >
                Edit Details
              </button>
            </div>
          ) : (
            /* Company Details Form */
            <CompanyForm onSubmitSuccess={handleSuccess} onCancel={handleCancel} />
          )}
        </div>
      </main>
    </div>
  );
};

export default CompanyInfo;
