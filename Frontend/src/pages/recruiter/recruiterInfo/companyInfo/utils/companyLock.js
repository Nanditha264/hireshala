// The signup flow stores this number until a recruiter enters the real one.
const PLACEHOLDER_CONTACT_NUMBER = "0000000000";

const hasText = (value) => typeof value === "string" && value.trim() !== "";

/**
 * A company whose required details are all filled is locked for recruiters:
 * only an admin can change it. Mirrors the backend rule.
 */
export const isCompanyFilled = (company) => {
  if (!company) return false;

  const contactNumber = company.contactNumber || company.contactNo;

  return (
    hasText(company.officialEmail || company.officeEmail) &&
    hasText(contactNumber) &&
    contactNumber.trim() !== PLACEHOLDER_CONTACT_NUMBER &&
    hasText(company.industry) &&
    hasText(company.companySize) &&
    hasText(company.headquartersLocation || company.location) &&
    hasText(company.fullAddress)
  );
};
