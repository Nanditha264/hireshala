/**
 * Centralized Auth Validation Utilities
 * Enforces email format, domain TLD verification, corporate email rules, password strength, and sanitization.
 */

// Common public webmail domains (used to require corporate emails for recruiters)
// A Set rather than an array — .has() is a direct lookup instead of a scan.
const PUBLIC_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.in",
  "yahoo.in",
  "yahoo.co.uk",
  "ymail.com",
  "rocketmail.com",
  "hotmail.com",
  "hotmail.co.uk",
  "hotmail.in",
  "outlook.com",
  "outlook.in",
  "live.com",
  "live.in",
  "msn.com",
  "aol.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "mail.com",
  "protonmail.com",
  "proton.me",
  "pm.me",
  "zoho.com",
  "zohomail.com",
  "zohomail.in",
  "yandex.com",
  "yandex.ru",
  "rediffmail.com",
  "gmx.com",
  "gmx.net",
  "tutanota.com",
  "tuta.io",
  "fastmail.com",
]);

const isPersonalEmailDomain = (domain) => {
  if (!domain) return false;
  const normalized = domain.toLowerCase();
  if (PUBLIC_EMAIL_DOMAINS.has(normalized)) return true;
  for (const provider of PUBLIC_EMAIL_DOMAINS) {
    if (normalized.endsWith(`.${provider}`)) {
      return true;
    }
  }
  return false;
};

// Only these domain endings are accepted. Any provider is fine
// (gmail, yahoo, a company domain) as long as it ends in one of these.
const ALLOWED_TLDS = new Set(["com", "in"]);

const EMAIL_REGEX =
  /^[a-zA-Z0-9_%+-]+(?:\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}$/;

const COMPANY_NAME_REGEX = /^(?=.*[a-zA-Z])[a-zA-Z0-9\s.,&'’"()\-/+:!#]+$/;

/**
 * Validates Email input.
 * @param {string} val Email string
 * @param {object} options { isCorporate: boolean, maxLength: number }
 * @returns {string} Error message or empty string
 */
export function validateEmail(val, { isCorporate = false, maxLength = 100 } = {}) {
  if (!val?.trim()) {
    return isCorporate
      ? "Corporate email address is required"
      : "Email address is required";
  }

  const trimmed = val.trim();

  if (trimmed.length > maxLength) {
    return `Email address cannot exceed ${maxLength} characters`;
  }

  if (!EMAIL_REGEX.test(trimmed)) {
    return isCorporate
      ? "Please enter a valid corporate email address."
      : "Please enter a valid email address (e.g. name@domain.com)";
  }

  const domain = trimmed.split("@")[1]?.toLowerCase();

  if (isCorporate) {
    if (isPersonalEmailDomain(domain)) {
      return "Please enter a valid corporate email address.";
    }
    return "";
  }

  // Everything after the last dot — "com" in mail.yahoo.com, "in" in company.in
  const tld = domain?.split(".").pop();
  if (!ALLOWED_TLDS.has(tld)) {
    return "Email must end in .com or .in";
  }

  return "";
}

/**
 * Validates Password input.
 * @param {string} val Password string
 * @param {object} options { minLength: number, maxLength: number, strict: boolean }
 * @returns {string} Error message or empty string
 */
export function validatePassword(val, { minLength = 6, maxLength = 50, strict = false } = {}) {
  if (!val) {
    return "Password is required";
  }

  if (val.length < minLength) {
    return `Password must be at least ${minLength} characters`;
  }

  if (val.length > maxLength) {
    return `Password cannot exceed ${maxLength} characters`;
  }

  if (strict) {
    if (!/[A-Z]/.test(val)) {
      return "Password must include at least one uppercase letter";
    }
    if (!/[a-z]/.test(val)) {
      return "Password must include at least one lowercase letter";
    }
    if (!/\d/.test(val)) {
      return "Password must include at least one number";
    }
    if (!/[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\/;']/.test(val)) {
      return "Password must include at least one special character";
    }
  }

  return "";
}

/**
 * Validates Confirm Password field.
 */
export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) {
    return "Please confirm your password";
  }
  if (password !== confirmPassword) {
    return "Passwords do not match";
  }
  return "";
}

/**
 * Validates Name input (First Name, Last Name).
 * @param {string} name Name string
 * @param {string} label Field label used in the error message
 * @param {object} options { minLength: number, maxLength: number }
 * @returns {string} Error message or empty string
 */
export function validateName(name, label = "Name", { minLength = 3, maxLength = 50 } = {}) {
  if (!name?.trim()) {
    return `${label} is required`;
  }
  const trimmed = name.trim();
  if (trimmed.length < minLength) {
    return `${label} must be at least ${minLength} characters`;
  }
  if (trimmed.length > maxLength) {
    return `${label} cannot exceed ${maxLength} characters`;
  }
  if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) {
    return `${label} can only contain letters`;
  }
  return "";
}

/**
 * Validates Company Name.
 * @param {string} company Company / organization name
 * @param {object} options { minLength: number, maxLength: number }
 * @returns {string} Error message or empty string
 */
export function validateCompany(company, { minLength = 2, maxLength = 200 } = {}) {
  if (!company?.trim()) {
    return "Company / Organization name is required";
  }
  const trimmed = company.trim();
  if (trimmed.length > maxLength) {
    return `Company name cannot exceed ${maxLength} characters`;
  }
  if (trimmed.length < minLength || !COMPANY_NAME_REGEX.test(trimmed)) {
    return "Please enter a valid company name.";
  }
  return "";
}

/**
 * SEO Document Hook for Auth Pages
 */
export function setAuthMeta({ title, description, preventIndex = true }) {
  if (title) document.title = title;

  let metaDesc = document.querySelector('meta[name="description"]');
  if (description) {
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", description);
  }

  if (preventIndex) {
    let metaRobots = document.querySelector('meta[name="robots"]');
    if (!metaRobots) {
      metaRobots = document.createElement("meta");
      metaRobots.name = "robots";
      document.head.appendChild(metaRobots);
    }
    metaRobots.setAttribute("content", "noindex, nofollow");
  }
}