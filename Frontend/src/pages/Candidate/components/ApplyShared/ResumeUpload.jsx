import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import UploadedFileCard from "./UploadedFileCard";

const MAX_SIZE = 3 * 1024 * 1024;

const ResumeUpload = ({ resume, setResume }) => {
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  const validateFile = (file) => {
    if (!file) return false;

    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowed.includes(file.type)) {
      setError("Only PDF, DOC and DOCX files are allowed.");
      return false;
    }

    if (file.size > MAX_SIZE) {
      setError("Maximum file size is 3 MB.");
      return false;
    }

    setError("");
    return true;
  };

  const handleUpload = (file) => {
    if (validateFile(file)) {
      setResume(file);
    }
  };

  return (
    <>
      <div className="w-full min-h-[140px] sm:min-h-[160px] py-5 sm:py-6 px-4 sm:px-6 rounded-xl sm:rounded-2xl border-2 border-dashed border-[#A0C4FF] bg-[#EEF2FD] flex flex-col items-center justify-center">
        <input
          ref={inputRef}
          type="file"
          hidden
          accept=".pdf,.doc,.docx"
          onChange={(e) => handleUpload(e.target.files[0])}
        />

        {!resume ? (
          <div className="flex flex-col items-center justify-center text-center">
            {/* Upload Icon */}
            <UploadCloud
              className="w-10 h-10 sm:w-12 sm:h-12 text-[#2554E0] stroke-[1.5]"
            />

            {/* Upload Button */}
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-3 sm:mt-3.5 px-6 sm:px-7 py-2.5 bg-[#2554E0] hover:bg-[#1D44B8] text-white font-semibold rounded-xl text-[13px] sm:text-[14px] shadow-xs cursor-pointer transition"
            >
              Upload Resume
            </button>

            {/* Supported Formats */}
            <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-[12px] text-[#64748B]">
              Supported formats: PDF, DOCX (Max 3MB)
            </p>
          </div>
        ) : (
          <UploadedFileCard
            file={resume}
            onRemove={() => setResume(null)}
            onChangeFile={() => inputRef.current?.click()}
          />
        )}
      </div>

      {error && (
        <p className="mt-2 text-xs sm:text-sm text-red-500 font-medium">
          {error}
        </p>
      )}
    </>
  );
};

export default ResumeUpload;
