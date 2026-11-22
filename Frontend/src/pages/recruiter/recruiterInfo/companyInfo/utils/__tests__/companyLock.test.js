import { describe, it, expect } from "vitest";
import { isCompanyFilled } from "../companyLock";

const filled = {
  officialEmail: "hr@acme.com",
  contactNumber: "9876543210",
  industry: "Technology",
  companySize: "51-200",
  headquartersLocation: "Pune",
  fullAddress: "MG Road, Pune",
};

describe("isCompanyFilled", () => {
  it("is true when every required detail is present", () => {
    expect(isCompanyFilled(filled)).toBe(true);
  });

  it("accepts the alias field names the API also returns", () => {
    expect(
      isCompanyFilled({
        officeEmail: "hr@acme.com",
        contactNo: "9876543210",
        industry: "Technology",
        companySize: "11-50",
        location: "Pune",
        fullAddress: "MG Road",
      }),
    ).toBe(true);
  });

  it("is false for a missing company", () => {
    expect(isCompanyFilled(null)).toBe(false);
    expect(isCompanyFilled(undefined)).toBe(false);
  });

  it.each(["officialEmail", "contactNumber", "industry", "companySize", "headquartersLocation", "fullAddress"])(
    "is false when %s is empty",
    (field) => {
      expect(isCompanyFilled({ ...filled, [field]: "  " })).toBe(false);
      expect(isCompanyFilled({ ...filled, [field]: undefined })).toBe(false);
    },
  );

  it("does not count the signup placeholder number as filled", () => {
    expect(isCompanyFilled({ ...filled, contactNumber: "0000000000" })).toBe(false);
  });
});
