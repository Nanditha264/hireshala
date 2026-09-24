import { FileText, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import CandidateProfileSection from "./CandidateProfileSection";

const ResumeSection = ({ profileData }) => {
  const resume = profileData?.resume;
  const hasResume = Boolean(resume && (typeof resume === "string" || resume.url || resume.fileName));

  const resumeFileName = typeof resume === "string" 
    ? "Resume.pdf" 
    : (resume?.fileName || "Resume.pdf");

  const resumeUrl = typeof resume === "string" ? resume : (resume?.url || "#");

  return (
    <CandidateProfileSection
      title="Resume"
      icon={FileText}
      editPath="/resume-upload"
    >
      {/* Body */}
      <div className="px-3 sm:px-6 py-3 sm:py-3.5">
        {hasResume ? (
          /* Resume Card */
          <div className="w-full sm:w-[348px] max-w-full rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3">
            <div className="flex items-center gap-2.5 sm:gap-3 w-full">
              {/* PDF Icon */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#FFF5F5] flex flex-col items-center justify-center flex-shrink-0">
                <FileText size={14} className="text-red-500 sm:hidden" />
                <FileText size={16} className="text-red-500 hidden sm:block" />
                <span className="text-[7px] font-bold text-red-500 leading-none mt-0.5">
                  PDF
                </span>
              </div>

              {/* Resume Details */}
              <div className="flex-1 min-w-0">
                {/* File Name & Badge */}
                <div className="flex items-center justify-between gap-1.5">
                  <a 
                    href={resumeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[12px] sm:text-[13px] font-semibold text-[#2563EB] hover:underline truncate"
                  >
                    {resumeFileName}
                  </a>

                  <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 border border-emerald-200 px-1.5 sm:px-2 py-0.5 text-[9px] font-medium text-emerald-700 shrink-0">
                    Uploaded ✓
                  </span>
                </div>

                {/* Upload Date */}
                <p className="mt-0.5 text-[10px] sm:text-[11px] text-gray-400">
                  {resume?.updatedAt ? `Updated on ${new Date(resume.updatedAt).toLocaleDateString("en-GB")}` : "Uploaded"}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* No Resume State */
          <div className="flex items-center justify-between p-3.5 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-slate-100 text-slate-500">
                <FileText size={20} />
              </div>
              <div>
                <p className="text-[13px] font-medium text-slate-700">No resume uploaded yet</p>
                <p className="text-[11px] text-slate-400">Upload your resume to increase visibility to recruiters.</p>
              </div>
            </div>
            <Link
              to="/resume-upload"
              className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-semibold text-blue-600 border border-blue-200 rounded-lg bg-white hover:bg-blue-50 transition-colors"
            >
              <Upload size={14} />
              <span>Upload</span>
            </Link>
          </div>
        )}
      </div>
    </CandidateProfileSection>
  );
};

export default ResumeSection;