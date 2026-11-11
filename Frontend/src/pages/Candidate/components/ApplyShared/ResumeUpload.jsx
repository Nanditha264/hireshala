import { useState, useEffect } from "react";
import { Link2, ExternalLink, Edit3, Check, X, AlertCircle } from "lucide-react";

const INVALID_FILE_EXTS = new Set([
  "pdf", "doc", "docx", "txt", "rtf", "odt", "png", "jpg", "jpeg", "gif", "zip", "rar", "tar", "gz"
]);

export const isIpOrLocalhost = (urlStr) => {
  if (!urlStr || typeof urlStr !== "string") return false;
  const clean = urlStr.trim().replace(/^https?:\/\//i, "");
  return (
    /^(\d{1,3}\.){3}\d{1,3}(:\d+)?(\/.*)?$/i.test(clean) ||
    /^(localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/i.test(clean)
  );
};

export const sanitizeAndValidateUrl = (urlStr) => {
  if (!urlStr || typeof urlStr !== "string") {
    return { isValid: false, formatted: "", message: "Please enter your resume URL." };
  }
  let trimmed = urlStr.trim();
  if (!trimmed) {
    return { isValid: false, formatted: "", message: "Please enter your resume URL." };
  }

  // Reject local file paths (e.g., C:\..., /Users/..., file://)
  if (/^[a-zA-Z]:[\\/]/i.test(trimmed) || /^\/[a-zA-Z0-9_-]/i.test(trimmed) || /^file:\/\//i.test(trimmed)) {
    return {
      isValid: false,
      formatted: trimmed,
      message: "File paths are not supported. Only public web links (e.g. Google Drive, OneDrive) are accepted."
    };
  }

  // Reject plain file names (e.g., my_resume.pdf, resume.docx)
  const plainFileMatch = trimmed.match(/^([a-zA-Z0-9_\-\s]+)\.([a-zA-Z0-9]+)$/i);
  if (plainFileMatch) {
    const ext = plainFileMatch[2].toLowerCase();
    if (INVALID_FILE_EXTS.has(ext)) {
      return {
        isValid: false,
        formatted: trimmed,
        message: "Only resume URLs are accepted (e.g. Google Drive link), not local file names."
      };
    }
  }

  // Normalize protocol
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }

  try {
    const parsed = new URL(trimmed);
    const isHttp = parsed.protocol === "http:" || parsed.protocol === "https:";
    const hostname = parsed.hostname.toLowerCase();

    if (!isHttp) {
      return {
        isValid: false,
        formatted: trimmed,
        message: "Only http:// or https:// URLs are accepted."
      };
    }

    if (isIpOrLocalhost(trimmed) || isIpOrLocalhost(hostname)) {
      return {
        isValid: false,
        formatted: trimmed,
        message: "Please enter a public web link (e.g. Google Drive), not an IP address."
      };
    }

    const hostParts = hostname.split(".");
    if (hostParts.length < 2) {
      return {
        isValid: false,
        formatted: trimmed,
        message: "Please enter a valid resume link (e.g. https://drive.google.com/...)."
      };
    }

    const tld = hostParts[hostParts.length - 1];
    if (INVALID_FILE_EXTS.has(tld)) {
      return {
        isValid: false,
        formatted: trimmed,
        message: "Please enter a valid resume link (e.g. Google Drive / OneDrive), not a file name."
      };
    }

    if (!/^[a-z]{2,24}$/i.test(tld)) {
      return {
        isValid: false,
        formatted: trimmed,
        message: "Please enter a valid website URL."
      };
    }

    return { isValid: true, formatted: parsed.href, message: "" };
  } catch (e) {
    console.debug("Invalid resume URL:", e);
  }

  return {
    isValid: false,
    formatted: trimmed,
    message: "Please enter a valid resume URL (e.g. https://drive.google.com/...)."
  };
};

const ResumeUpload = ({ resume, setResume }) => {
  // Check sessionStorage so refreshing during edit mode stays in edit mode
  const [isEditing, setIsEditing] = useState(() => {
    try {
      return sessionStorage.getItem("candidateResume_isEditing") === "true";
    } catch {
      return false;
    }
  });

  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const rawUrl = typeof resume === "string" ? resume : (resume?.url || resume?.secureUrl || "");
    const savedUrl = localStorage.getItem("candidateResumeUrl") || "";

    const candidateUrl = rawUrl || savedUrl;

    if (candidateUrl) {
      const validation = sanitizeAndValidateUrl(candidateUrl);
      if (!validation.isValid || isIpOrLocalhost(candidateUrl)) {
        // Clear out invalid IP / internal address / non-URL string
        try {
          localStorage.removeItem("candidateResumeUrl");
        } catch (e) {
          console.debug("Failed to remove invalid resume URL:", e);
        }
        setUrlInput("");
        setResume(null);
        setIsEditing(true);
        sessionStorage.removeItem("candidateResume_isEditing");
      } else {
        setUrlInput(validation.formatted);
        // Only switch to view card if user wasn't actively editing
        const wasEditing = sessionStorage.getItem("candidateResume_isEditing") === "true";
        if (!wasEditing) {
          setIsEditing(false);
        }
      }
    } else {
      setIsEditing(true);
    }
  }, [resume, setResume]);

  const handleUrlInputChange = (val) => {
    setUrlInput(val);
    if (error) setError("");

    const trimmed = val.trim();
    if (!trimmed) {
      setResume(null);
      try {
        localStorage.removeItem("candidateResumeUrl");
      } catch (e) {
        console.debug("Failed to clear resume URL:", e);
      }
      return;
    }

    if (isIpOrLocalhost(trimmed)) {
      setError("Please enter a valid document link (e.g. Google Drive), not an IP address.");
      setResume(null);
      return;
    }

    const { isValid, formatted } = sanitizeAndValidateUrl(trimmed);
    if (isValid) {
      setError("");
      setResume({ url: formatted, name: "Resume Link", isExisting: true });
      try {
        localStorage.setItem("candidateResumeUrl", formatted);
      } catch (e) {
        console.debug("Failed to cache resume URL:", e);
      }
    } else {
      // Keep resume null when input is not a valid URL
      setResume(null);
    }
  };

  const handleSaveUrl = () => {
    if (!urlInput || !urlInput.trim()) {
      setError("Please enter your resume URL.");
      setResume(null);
      return;
    }

    if (isIpOrLocalhost(urlInput.trim())) {
      setError("Please enter a valid public link (e.g. Google Drive), not an IP address.");
      setResume(null);
      return;
    }

    const { isValid, formatted, message } = sanitizeAndValidateUrl(urlInput);
    if (!isValid) {
      setError(message || "Please enter a valid resume URL (e.g. https://drive.google.com/...)");
      setResume(null);
      return;
    }

    setError("");
    setUrlInput(formatted);
    setResume({ url: formatted, name: "Resume Link", isExisting: true });
    try {
      localStorage.setItem("candidateResumeUrl", formatted);
      sessionStorage.removeItem("candidateResume_isEditing");
    } catch (e) {
      console.debug("Failed to persist resume URL state:", e);
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    try {
      sessionStorage.removeItem("candidateResume_isEditing");
    } catch (e) {
      console.debug("Failed to clear resume edit flag:", e);
    }
    setError("");

    const rawUrl = typeof resume === "string" ? resume : (resume?.url || resume?.secureUrl || "");
    const savedUrl = localStorage.getItem("candidateResumeUrl") || "";
    const existing = rawUrl || savedUrl;

    const validation = sanitizeAndValidateUrl(existing);
    if (validation.isValid) {
      setUrlInput(validation.formatted);
      setIsEditing(false);
    }
  };

  const handleStartEditing = () => {
    try {
      sessionStorage.setItem("candidateResume_isEditing", "true");
    } catch (e) {
      console.debug("Failed to persist resume edit flag:", e);
    }
    setIsEditing(true);
  };

  const rawUrl = typeof resume === "string" ? resume : (resume?.url || resume?.secureUrl || urlInput);
  const validated = sanitizeAndValidateUrl(rawUrl);
  const activeUrl = validated.isValid ? validated.formatted : "";

  return (
    <div className="w-full py-2 px-4 sm:px-6 rounded-xl sm:rounded-2xl border border-[#CBDDF8] bg-[#F0F4FC] flex flex-col justify-center">
      {!isEditing && activeUrl ? (
        /* View Card */
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 py-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#2554E0] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Link2 size={20} />
            </div>
            <div className="min-w-0 py-0.5">
              <p className="text-xs font-bold text-[#2554E0] uppercase tracking-wider">Submitted Resume URL</p>
              <p className="text-[10px] md:text-sm font-semibold text-slate-800 truncate max-w-[200px] md:max-w-[400px] py-0.5">
                {activeUrl}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={activeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#CBDDF8] hover:bg-[#EEF2FD] text-[#2554E0] text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <span>view Link</span>
              <ExternalLink size={13} />
            </a>
            <button
              type="button"
              onClick={handleStartEditing}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2554E0] hover:bg-[#1D44B8] text-white text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Edit3 size={13} />
              <span>Change Link</span>
            </button>
          </div>
        </div>
      ) : (
        /* Edit / Input Mode */
        <div className="flex flex-col gap-2 py-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#0D1B3E] flex items-center gap-1.5">
              <Link2 size={16} className="text-[#2554E0]" />
              <span>Resume Link / Drive URL *</span>
            </label>

            {activeUrl && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 transition cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 w-full py-1">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => handleUrlInputChange(e.target.value)}
              placeholder="https://drive.google.com/file/d/... or https://..."
              className="w-full flex-1 h-10 px-3.5 py-2 rounded-xl border border-[#CBDDF8] bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#2554E0] focus:ring-2 focus:ring-[#2554E0]/20 transition shadow-2xs"
            />
            <button
              type="button"
              onClick={handleSaveUrl}
              className="w-full sm:w-auto h-10 px-5 bg-[#2554E0] hover:bg-[#1D44B8] text-white font-bold rounded-xl text-xs shadow-xs cursor-pointer transition whitespace-nowrap"
            >
              Save Link
            </button>
          </div>

          <p className="text-[11px] text-slate-500">
            Please share a Google Drive / OneDrive / Portfolio link set to "Anyone with link can view".
          </p>

          {error && (
            <p className="text-xs font-semibold text-red-500 flex items-center gap-1">
              <AlertCircle size={13} className="shrink-0" />
              <span>{error}</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
