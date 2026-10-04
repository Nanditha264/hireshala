import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, MapPin, Banknote, Building2 } from "lucide-react";

import JobInfoCard from "./JobInfoCard";
import ResumeUpload from "./ResumeUpload";
import ConfirmationCheckboxes from "./ConfirmationCheckboxes";
import ActionButtons from "./ActionButtons";
import ApplicationSuccessModal from "./ApplicationSuccessModal";

const ApplyInternshipPage = ({
  headerTitle = "Internships",
  data = {},
  type = "Internship",
  cancelPath,
  continuePath,
  continueButtonText,
}) => {
  const navigate = useNavigate();

  const [resume, setResume] = useState(() => {
    try {
      const savedUrl = localStorage.getItem("candidateResumeUrl");
      const isBad = !savedUrl || savedUrl.includes("cloudinary.com") || /^(https?:\/\/)?(\d{1,3}\.){3}\d{1,3}/.test(savedUrl.trim());
      if (!isBad) {
        return {
          url: savedUrl.trim(),
          name: "Resume Link",
          isExisting: true,
        };
      } else if (savedUrl && /^(https?:\/\/)?(\d{1,3}\.){3}\d{1,3}/.test(savedUrl.trim())) {
        localStorage.removeItem("candidateResumeUrl");
      }
    } catch (e) {}
    return null;
  });
  const [confirmInfo, setConfirmInfo] = useState(false);
  const [shareProfile, setShareProfile] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const canSubmit = resume !== null && confirmInfo && shareProfile;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setIsSubmitted(true);
  };

  const handleCancel = () => {
    setResume(null);
    setConfirmInfo(false);
    setShareProfile(false);
    navigate(cancelPath);
  };

  const formattedDate = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  const jobData = {
    company: data?.company || "HireShala",
    managedBy: data?.managedBy || "MANAGED BY HIRESHALA",
    title: data?.title || "Software Engineering Intern",
    mode: data?.mode || "HYBRID",
    logo: data?.companyLogo || data?.logo || null,
  };

  const metrics = [
    { icon: Calendar, label: "DURATION", value: data?.duration || "2 Months" },
    { icon: MapPin, label: "LOCATION", value: data?.location || "Pune, Maharashtra" },
    { icon: Banknote, label: "STIPEND", value: data?.stipend || "₹45,000 / Month" },
    { icon: Building2, label: "OPENINGS", value: data?.openings || "21" },
  ];

  return (
    <div className="p-3 sm:p-6 lg:p-8 flex justify-center items-start w-full bg-[#F4F6FB] min-h-screen">
      <div
        style={{
          background: "linear-gradient(180deg, #BFDBFE 0%, #FFFFFF 100%)",
        }}
        className="relative w-full max-w-[1040px] rounded-[20px] sm:rounded-[28px] border border-[#CBDDF8] shadow-xs p-4 sm:p-6.5 md:p-8"
      >
        {/* Dynamic Opportunity Header Info Card */}
        <JobInfoCard data={jobData} metrics={metrics} />

        <h2 className="mt-5 sm:mt-7 mb-3 sm:mb-4 text-[15px] sm:text-[17px] font-bold text-[#0D1B3E]">
          Quick Apply with Resume
        </h2>

        <ResumeUpload resume={resume} setResume={setResume} />

        <ConfirmationCheckboxes
          confirmInfo={confirmInfo}
          setConfirmInfo={setConfirmInfo}
          shareProfile={shareProfile}
          setShareProfile={setShareProfile}
        />

        <ActionButtons
          canSubmit={canSubmit}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>

      {/* SUCCESS MODAL */}
      <ApplicationSuccessModal
        isOpen={isSubmitted}
        onClose={() => setIsSubmitted(false)}
        data={data}
        type={type}
        continuePath={continuePath}
        continueButtonText={continueButtonText}
        formattedDate={formattedDate}
      />
    </div>
  );
};

export default ApplyInternshipPage;