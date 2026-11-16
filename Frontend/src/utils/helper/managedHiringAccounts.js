// Local storage helpers for the Admin "Managed Hiring" module.
// NOTE: The forged local-credential / local-JWT demo login path was removed.
// Managed Hiring accounts must authenticate through the real /auth/login flow.
export const MANAGED_HIRING_ACCOUNTS_KEY = "managed_hiring_hr_accounts";

/**
 * Retrieve persisted Managed Hiring HR accounts from localStorage.
 * Seeds storage with fallbackList if nothing is persisted yet.
 */
export function getStoredHrAccounts(fallbackList = []) {
  try {
    const raw = localStorage.getItem(MANAGED_HIRING_ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        // Ensure standard seed accounts are included
        const existingEmails = new Set(parsed.map((a) => (a.email || "").toLowerCase()));
        const missingSeeds = (fallbackList || []).filter(
          (f) => f?.email && !existingEmails.has(f.email.toLowerCase())
        );
        if (missingSeeds.length > 0) {
          const merged = [...missingSeeds, ...parsed];
          localStorage.setItem(MANAGED_HIRING_ACCOUNTS_KEY, JSON.stringify(merged));
          return merged;
        }
        return parsed;
      }
    }
    if (Array.isArray(fallbackList) && fallbackList.length > 0) {
      localStorage.setItem(
        MANAGED_HIRING_ACCOUNTS_KEY,
        JSON.stringify(fallbackList)
      );
    }
  } catch (err) {
    console.warn("Failed to read stored HR accounts:", err);
  }
  return Array.isArray(fallbackList) ? fallbackList : [];
}

/**
 * Persist Managed Hiring HR accounts to localStorage.
 */
export function saveStoredHrAccounts(accounts) {
  try {
    if (Array.isArray(accounts)) {
      localStorage.setItem(
        MANAGED_HIRING_ACCOUNTS_KEY,
        JSON.stringify(accounts)
      );
    }
  } catch (err) {
    console.warn("Failed to save HR accounts:", err);
  }
}
