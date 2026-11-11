import { useState, useEffect } from "react";
import { Link2, Globe } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

import Stepper from "../Components/Stepper";
import Header from "../Components/Header";
import SaveAndContinue from "../Components/SaveAndContinue";
import { uploadCandidateResume, getCandidateProfile } from "../../../../services/candidate/candidateServices";
import { sanitizeAndValidateUrl } from "../../components/ApplyShared/ResumeUpload";
import { useProfilePercentage } from "../hooks/useProfilePercentage";
import { useSubmitHandler } from "../hooks/useSubmitHandler";

const ResumeUpload = () => {
  const [resumeUrl, setResumeUrl] = useState("");
  const [error, setError] = useState("");
  const { percentage, setPercentage } = useProfilePercentage();
  const { isLoading, handleSubmit } = useSubmitHandler();

  const navigate = useNavigate();
  const location = useLocation();

  // Load existing user-entered resume URL on mount if available
  useEffect(() => {
    let isMounted = true;

    const loadResumeData = async () => {
      try {
        const savedUrl = localStorage.getItem("candidateResumeUrl");
        if (savedUrl && isMounted) {
          const v = sanitizeAndValidateUrl(savedUrl);
          if (v.isValid) {
            setResumeUrl(v.formatted);
          } else {
            try {
              localStorage.removeItem("candidateResumeUrl");
            } catch (e) {
              console.debug("Failed to clear invalid resume URL:", e);
            }
          }
        }

        const res = await getCandidateProfile();
        if (res?.success && isMounted) {
          const c = res.data?.data || res.data || {};
          const resume = c.resume;
          const rUrl = typeof resume === "string" ? resume : (resume?.url || resume?.secureUrl || "");
          if (rUrl) {
            const v = sanitizeAndValidateUrl(rUrl);
            if (v.isValid) {
              setResumeUrl(v.formatted);
              try {
                localStorage.setItem("candidateResumeUrl", v.formatted);
              } catch (e) {
                console.debug("Failed to cache resume URL:", e);
              }
            }
          }
        }
      } catch (err) {
        console.error("Failed to load resume URL:", err);
      }
    };

    loadResumeData();

    return () => {
      isMounted = false;
    };
  }, []);

  const validateUrl = (urlStr) => {
    const { isValid, formatted, message } = sanitizeAndValidateUrl(urlStr);
    if (!isValid) {
      setError(message || "Please enter a valid URL (e.g. https://drive.google.com/...)");
      return false;
    }
    setError("");
    return formatted;
  };

  const handleSubmitResume = async () => {
    const validUrl = validateUrl(resumeUrl);
    if (!validUrl) return;

    await handleSubmit(() => uploadCandidateResume(validUrl), {
      message: "Resume URL saved successfully!",
      callback: (data) => {
        const updatedPercentage = data?.profileCompletionPercentage || percentage || 85;
        setPercentage(updatedPercentage);

        // Save resume URL to localStorage
        localStorage.setItem("candidateResumeUrl", validUrl);
        localStorage.setItem(
          "resumeUpload",
          JSON.stringify({
            url: validUrl,
            name: "Resume Link",
            type: "url",
            lastModified: Date.now(),
          })
        );

        navigate("/student/dashboard");
      },
    });
  };

  return (
    <main className="min-h-screen bg-[#F4F7FB]">
      <Header />

      <div className="mx-auto w-full max-w-[1120px] px-4 py-6 sm:px-6">
        <Stepper currentStep={4} />

        <section className="rounded-2xl border border-[#C9D1DF] bg-white px-5 py-6 shadow-sm sm:px-8">
          <div className="flex items-center gap-2 mb-2">
            <Link2 size={24} strokeWidth={2} className="text-[#0055FF]" />
            <h1 className="text-xl font-bold text-[#20242A]">
              Resume / CV Link
            </h1>
          </div>
          <p className="text-sm text-[#667085] mb-6">
            Provide a viewable link to your resume (e.g. Google Drive, OneDrive, Notion, Dropbox, or Portfolio URL).
          </p>

          <div className="rounded-xl border border-[#DCE5FF] bg-[#F0F4FC] p-5 sm:p-6 mb-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#002B76] mb-3">
              <Globe size={18} className="text-[#0055FF]" />
              <span>Resume URL / Google Drive Link</span>
            </div>

            <div className="relative w-full">
              <input
                type="url"
                value={resumeUrl}
                onChange={(e) => {
                  setResumeUrl(e.target.value);
                  if (error) setError("");
                }}
                placeholder="https://drive.google.com/file/d/... or https://myportfolio.com/resume"
                className="w-full h-12 px-4 rounded-xl border border-[#B8C1D1] bg-white text-sm text-[#20242A] placeholder-[#98A2B3] focus:outline-none focus:border-[#0055FF] focus:ring-2 focus:ring-[#0055FF]/20 transition"
              />
            </div>

            {error && (
              <p className="mt-2 text-xs font-semibold text-red-500">{error}</p>
            )}

            {/* Link Hints */}

          </div>

          <SaveAndContinue
            onClick={handleSubmitResume}
            onBack={() => navigate("/career-preferences")}
            isLoading={isLoading}

          />
        </section>
      </div>
    </main>
  );
};

export default ResumeUpload;
