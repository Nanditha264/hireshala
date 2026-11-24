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
