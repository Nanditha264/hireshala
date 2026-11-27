import useProgramPricing from "./useProgramPricing";

export const formatRupees = (amount) => `₹${Number(amount).toLocaleString("en-IN")}`;

/**
 * The Premium Opportunities application fee the admin has set, kept up to date
 * while the page is open. `amount` is null (and `formatted` is empty) whenever the
 * price is missing, zero or switched off, so a screen never shows a made-up number.
 */
export default function usePremiumOpportunityPrice() {
  const { premiumOpportunity, loading } = useProgramPricing();

  const price = Number(premiumOpportunity?.price);
  const isActive = premiumOpportunity ? premiumOpportunity.isActive !== false : false;
  const amount = isActive && Number.isFinite(price) && price > 0 ? price : null;

  return {
    amount,
    formatted: amount === null ? "" : formatRupees(amount),
    isActive,
    loading: Boolean(loading),
  };
}
