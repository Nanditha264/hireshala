/**
 * Password policy: at least 8 characters, with one uppercase letter,
 * one lowercase letter, one number, and one special character.
 * Rules are ordered so the error message points to the first thing
 * the user needs to fix.
 */
export const PASSWORD_REQUIREMENTS = [
  { test: (value) => value.length >= 8, label: "at least 8 characters" },
  { test: (value) => /[A-Z]/.test(value), label: "one uppercase letter" },
  { test: (value) => /[a-z]/.test(value), label: "one lowercase letter" },
  { test: (value) => /\d/.test(value), label: "one number" },
  { test: (value) => /[^A-Za-z0-9]/.test(value), label: "one special character" },
];

/**
 * Returns an empty string when the password satisfies every rule,
 * otherwise a message naming the first unmet requirement.
 */
export function getPasswordError(password) {
  const unmet = PASSWORD_REQUIREMENTS.find((rule) => !rule.test(password));
  return unmet ? `Password must include ${unmet.label}.` : "";
}

/**
 * Returns an empty string when confirmPassword matches password,
 * otherwise a mismatch message. Skips the check while empty so the
 * field doesn't show an error before the user has typed anything.
 */
export function getConfirmPasswordError(password, confirmPassword) {
  if (!confirmPassword) return "";
  return confirmPassword !== password ? "Passwords do not match." : "";
}