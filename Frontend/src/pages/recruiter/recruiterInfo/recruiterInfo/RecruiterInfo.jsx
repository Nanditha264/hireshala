import { useNavigate } from "react-router-dom";

import RecuriterNavbar from "../../Navbar/RecuriterNavbar";
import BackgroundDesign from "./BackgroundDesign";
import RecruiterForm from "./RecruiterForm";

/**
 * RecruiterInfo Page
 * Pixel-perfect Recruiter details form page matching Figma design specs.
 */
const RecruiterInfo = () => {
  const navigate = useNavigate();

  const handleSuccess = (data) => {
    console.log("Recruiter Information Submitted:", data);
    try {
      sessionStorage.setItem("recruiterFormData", JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
    navigate("/recruiter/company-info", { state: { recruiterData: data } });
  };

  return (
    <div className="min-h-screen flex flex-col font-inter relative bg-[#F2F5FC] text-[#101828] selection:bg-blue-100">
      {/* Recruiter Navbar */}
      <RecuriterNavbar />

      {/* Abstract Background Artwork */}
      <BackgroundDesign />

      {/* Main Content Area */}
      <main className="relative z-10 grow flex items-center justify-center mt-3 sm:mt-6 p-3 sm:p-6 lg:p-8">
        <div className="w-full max-w-[1150px] bg-white rounded-[18px] sm:rounded-[24px] border border-[#BFC6D1] shadow-[0px_4px_24px_rgba(16,24,40,0.06)] p-4 sm:p-10 md:p-12 transition-all">
          {/* Recruiter Form */}
          <RecruiterForm onSubmitSuccess={handleSuccess} />
        </div>
      </main>
    </div>
  );
};

export default RecruiterInfo;
