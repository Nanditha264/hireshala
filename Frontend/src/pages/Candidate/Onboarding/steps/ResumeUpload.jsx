import { useState, useRef, useEffect } from "react";
import { Check, FileText, CloudUpload, X } from "lucide-react";

import Stepper from "../Components/Stepper";
import Header from "../Components/Header";
import SaveAndContinue from "../Components/SaveAndContinue";
import { useNavigate } from "react-router-dom";
import { uploadCandidateResume } from "../../../../services/candidate/candidateServices";
import { useProfilePercentage } from "../hooks/useProfilePercentage";
import { useSubmitHandler } from "../hooks/useSubmitHandler";

const ResumeUpload = () => {
  const [resume, setResume] = useState(null);
  const [resumeMetadata, setResumeMetadata] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const { percentage, setPercentage } = useProfilePercentage();
  const { isLoading, handleSubmit } = useSubmitHandler();

  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // =========================================================
  // LOAD RESUME FROM LOCALSTORAGE ON MOUNT
  // =========================================================

  useEffect(() => {
    try {
      const saved = localStorage.getItem("resumeUpload");
      if (saved) {
        const metadata = JSON.parse(saved);
        setResumeMetadata(metadata);
      }
    } catch (err) {
      console.error("Failed to load resume metadata:", err);
    }
  }, []);

  // =========================================================
  // SAVE & CONTINUE
  // =========================================================

  const handleSubmitResume = async () => {
    // Allow submission if either:
    // 1. User just uploaded a new file (resume in state), OR
    // 2. User had previously uploaded and metadata exists in localStorage
    if (!resume && !resumeMetadata) {
      setError("Please upload your resume.");
      return;
    }

    if (resume && !(resume instanceof File)) {
      setError("Resume file not found. Please upload again.");
      setResume(null);
      return;
    }

    // If user selected a new file, upload/update it
    if (resume) {
      await handleSubmit(() => uploadCandidateResume(resume), {
        message: "Resume uploaded successfully!",
        callback: (data) => {
          const updatedPercentage =
            data?.profileCompletionPercentage || percentage;
          setPercentage(updatedPercentage);

          // Save new resume metadata to localStorage
          localStorage.setItem(
            "resumeUpload",
            JSON.stringify({
              name: resume.name,
              size: resume.size,
              type: resume.type,
              lastModified: resume.lastModified,
            }),
          );

          // Keep all form data in localStorage - user can view/edit anytime
          // Data persists across sessions and is only cleared when user manually clears browser cache

          navigate("/student/dashboard");
        },
      });
    } else {
      // Resume already uploaded (stored in localStorage metadata)
      // No API call needed - just navigate forward
      navigate("/student/dashboard");
    }
  };

  // =========================================================
  // FILE CONFIGURATION
  // =========================================================

  // 3 MB
  const MAX_FILE_SIZE = 3 * 1024 * 1024;

  const allowedTypes = new Set([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]);

  // =========================================================
  // VALIDATE FILE
  // =========================================================

  const validateFile = (file) => {
    if (!file) return;

    if (!allowedTypes.has(file.type)) {
      setError("Only PDF, DOCX and DOC files are allowed.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Maximum file size is 3MB.");
      return;
    }

    setError("");
    setResume(file); // Store the actual File object, not metadata

    // -------------------------------------------------------
    // Save resume metadata to localStorage for reference only
    // (actual file content cannot be stored in localStorage)
    // -------------------------------------------------------

    localStorage.setItem(
      "resumeUpload",
      JSON.stringify({
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified,
      }),
    );
  };

  // =========================================================
  // FILE INPUT
  // =========================================================

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    validateFile(file);
  };

  // =========================================================
  // DRAG & DROP
  // =========================================================

  const handleDrop = (e) => {
    e.preventDefault();

    setIsDragging(false);

    const file = e.dataTransfer.files[0];

    validateFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();

    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // =========================================================
  // REMOVE RESUME
  // =========================================================

  const removeResume = (e) => {
    e.stopPropagation();

    setResume(null);
    setResumeMetadata(null);
    setError("");

    // Remove saved resume information
    localStorage.removeItem("resumeUpload");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // =========================================================
  // UI
  // =========================================================

  return (
    <main className="min-h-screen bg-[#F4F7FB]">
      {/* ================= HEADER ================= */}

      <Header />

      <div className="mx-auto w-full max-w-[1120px] px-4 py-6 sm:px-6">
        {/* ================= STEPPER ================= */}

        <Stepper currentStep={4} />

        {/* ================= MAIN CARD ================= */}

        <section className="rounded-2xl border border-[#C9D1DF] bg-white px-5 py-5 shadow-sm sm:px-8">
          {/* ================= HEADING ================= */}

          <div className="flex items-center gap-2">
            <FileText size={25} strokeWidth={1.8} className="text-[#20242A]" />

            <h1 className="text-xl font-semibold text-[#20242A]">
              Resume / CV
            </h1>
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* ================= UPLOAD AREA ================= */}

          {!resume && !resumeMetadata ? (
            /* ================= NO FILE: NATIVE BUTTON DROPZONE ================= */

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`
                mt-9
                w-full
                flex min-h-[270px]
                cursor-pointer
                flex-col
                items-center
                justify-center
                rounded-xl
                border
                border-dashed
                px-5
                text-center
                transition

                ${
                  isDragging
                    ? "border-[#0055FF] bg-[#E7EEFF]"
                    : "border-[#B8C1D1] bg-[#F0F4FC]"
                }
              `}
            >
              {/* Upload icon */}

              <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#DCE5FF]">
                <CloudUpload
                  size={42}
                  strokeWidth={2}
                  className="text-[#1746A2]"
                />
              </div>

              <h2 className="mt-3 text-lg font-semibold text-[#002B76]">
                Upload Resume
              </h2>

              <p className="mt-2 text-sm text-[#475467]">
                Drag and drop your file here, or click to{" "}
                <span className="text-[#0055FF] underline">browse</span> your
                local
                <br className="hidden sm:block" />
                computer.
              </p>

              {/* File Types */}

              <div className="mt-4 flex flex-wrap justify-center gap-3">
                {["PDF", "DOCX", "DOC"].map((type) => (
                  <div
                    key={type}
                    className="
                      flex items-center gap-1.5
                      rounded-full
                      border border-[#C8CEDA]
                      bg-[#F8F7FC]
                      px-3 py-1.5
                      text-xs text-[#667085]
                    "
                  >
                    <Check size={12} />

                    {type}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-[#667085]">
                Maximum file size: 3MB
              </p>
            </button>
          ) : (
            /* ================= FILE SELECTED OR STORED ================= */

            <div
              className="
                mt-9
                flex min-h-[270px]
                flex-col
                items-center
                justify-center
                rounded-xl
                border
                border-dashed
                border-[#B8C1D1]
                bg-[#F0F4FC]
                px-5
                text-center
              "
            >
              <div className="flex flex-col items-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-[#DCE5FF]">
                  <FileText size={40} className="text-[#1746A2]" />
                </div>

                <p className="mt-4 max-w-[400px] break-all font-semibold text-[#20242A]">
                  {resume?.name || resumeMetadata?.name || "Resume"}
                </p>

                <p className="mt-1 text-sm text-[#667085]">
                  {resume?.size
                    ? `${(resume.size / (1024 * 1024)).toFixed(2)} MB`
                    : resumeMetadata?.size
                      ? `${(resumeMetadata.size / (1024 * 1024)).toFixed(2)} MB`
                      : "Resume uploaded"}
                </p>

                {resumeMetadata && !resume && (
                  <p className="mt-2 text-xs text-[#667085] font-medium">
                    Previously uploaded
                  </p>
                )}

                <button
                  type="button"
                  onClick={removeResume}
                  className="
                    mt-4
                    flex items-center gap-2
                    text-sm font-semibold
                    text-red-500
                    cursor-pointer
                  "
                >
                  <X size={16} />
                  {resume ? "Remove File" : "Change Resume"}
                </button>
              </div>
            </div>
          )}

          {/* ================= ERROR ================= */}

          {error && (
            <p className="mt-2 text-sm font-medium text-red-500">{error}</p>
          )}

          {/* ================= BOTTOM BUTTONS ================= */}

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
