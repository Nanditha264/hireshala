import { useState, useEffect } from "react";
import { Link2, ExternalLink, Edit3 } from "lucide-react";

const ResumeUpload = ({ resume, setResume }) => {
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (resume) {
      const url = typeof resume === "string" ? resume : (resume.url || "");
      if (url && !url.includes("cloudinary.com")) {
        setUrlInput(url);
        setIsEditing(false);
      } else {
        setIsEditing(true);
      }
    } else {
      const savedUrl = localStorage.getItem("candidateResumeUrl");
      if (savedUrl && !savedUrl.includes("cloudinary.com")) {
        setUrlInput(savedUrl);
        setResume({ url: savedUrl, name: "Resume Link", isExisting: true });
        setIsEditing(false);
      } else {
        setIsEditing(true);
      }
    }
  }, [resume, setResume]);

  const handleSaveUrl = () => {
    if (!urlInput || !urlInput.trim()) {
      setError("Please enter your resume URL.");
      return;
    }

    let trimmed = urlInput.trim();
    if (!/^https?:\/\//i.test(trimmed)) {
      trimmed = `https://${trimmed}`;
    }

    try {
      new URL(trimmed);
      setError("");
      setUrlInput(trimmed);
      setResume({ url: trimmed, name: "Resume Link", isExisting: true });
      localStorage.setItem("candidateResumeUrl", trimmed);
      setIsEditing(false);
    } catch {
      setError("Please enter a valid web URL (e.g. https://drive.google.com/...)");
    }
  };

  const rawUrl = typeof resume === "string" ? resume : (resume?.url || urlInput);
  const activeUrl = rawUrl && !rawUrl.includes("cloudinary.com") ? rawUrl : "";

  return (
    <div className="w-full py-4 sm:py-5 px-4 sm:px-6 rounded-xl sm:rounded-2xl border border-[#CBDDF8] bg-[#F0F4FC] flex flex-col justify-center">
      {!isEditing && activeUrl ? (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#2554E0] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Link2 size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#2554E0] uppercase tracking-wider">Submitted Resume URL</p>
              <p className="text-[10px] md:text-sm font-semibold text-slate-800 truncate max-w-[200px] md:max-w-[400px] ">
                {activeUrl}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={activeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBDDF8] hover:bg-[#EEF2FD] text-[#2554E0] text-xs font-bold transition shadow-xs"
            >
              <span>view Link</span>
              <ExternalLink size={13} />
            </a>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2554E0] hover:bg-[#1D44B8] text-white text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Edit3 size={13} />
              <span>Change Link</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-2.5">
          <label className="text-xs font-bold text-[#0D1B3E] flex items-center gap-1.5">
            <Link2 size={16} className="text-[#2554E0]" />
            <span>Resume Link / Drive URL *</span>
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (error) setError("");
              }}
              placeholder="https://drive.google.com/file/d/... or https://..."
              className="w-full flex-1 h-11 px-3.5 rounded-xl border border-[#CBDDF8] bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#2554E0] focus:ring-2 focus:ring-[#2554E0]/20 transition"
            />
            <button
              type="button"
              onClick={handleSaveUrl}
              className="w-full sm:w-auto h-11 px-5 bg-[#2554E0] hover:bg-[#1D44B8] text-white font-bold rounded-xl text-xs shadow-xs cursor-pointer transition whitespace-nowrap"
            >
              Save Link
            </button>
          </div>

          <p className="text-[11px] text-slate-500">
            Please share a Google Drive / OneDrive / Portfolio link set to "Anyone with link can view".
          </p>

          {error && (
            <p className="text-xs font-semibold text-red-500">{error}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
