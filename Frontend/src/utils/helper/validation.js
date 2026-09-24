// Only these domain endings are accepted. Any provider is fine
// (gmail, yahoo, a company domain) as long as it ends in one of these.
// A Set rather than an array — .has() is a direct lookup instead of a scan.
const ALLOWED_TLDS = new Set(["com", "in"]);

// Split into labels that can't contain dots, so the engine has only one way
// to match any given input. The old [^\s@]+\.[^\s@]+ let both halves absorb
// dots, which made failing inputs backtrack heavily.
const EMAIL_RE = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)+$/;

/**
 * Validates email format
 * @param {string} email - Email to validate
 * @returns {string} Error message or empty string if valid
 */
export const validateEmail = (email) => {
  if (!email) {
    return "Email is required";
  }

  if (!EMAIL_RE.test(email.trim())) {
    return "Please enter a valid email address";
  }

  // Everything after the last dot — "com" in mail.yahoo.com, "in" in company.in
  const tld = email.trim().split("@")[1]?.toLowerCase().split(".").pop();
  if (!ALLOWED_TLDS.has(tld)) {
    return "Email must end in .com or .in";
  }

  return "";
};

/**
 * Validates password
 * @param {string} password - Password to validate
 * @param {Object} options - Validation options
 * @param {number} options.minLength - Minimum password length (default: 6)
 * @returns {string} Error message or empty string if valid
 */
export const validatePassword = (password, options = {}) => {
  const { minLength = 6 } = options;

  if (!password) {
    return "Password is required";
  }

  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters long`;
  }

  return "";
};