import { describe, it, expect } from "vitest";
import {
  getRecruiterBasePath,
  isManagedHiringPortalPath,
} from "../recruiterBasePath";

describe("recruiterBasePath", () => {
  it("resolves /premium-hr-recruiter base path", () => {
    expect(getRecruiterBasePath("/premium-hr-recruiter/jobs")).toBe("/premium-hr-recruiter");
    expect(isManagedHiringPortalPath("/premium-hr-recruiter/jobs")).toBe(true);
  });

  it("resolves /recruiter-manage-hiring base path", () => {
    expect(getRecruiterBasePath("/recruiter-manage-hiring/dashboard")).toBe("/recruiter-manage-hiring");
    expect(isManagedHiringPortalPath("/recruiter-manage-hiring/dashboard")).toBe(true);
  });

  it("falls back to /recruiter for standard recruiter and empty paths", () => {
    expect(getRecruiterBasePath("/recruiter/jobs")).toBe("/recruiter");
    expect(getRecruiterBasePath("")).toBe("/recruiter");
    expect(getRecruiterBasePath()).toBe("/recruiter");
    expect(isManagedHiringPortalPath("/recruiter/jobs")).toBe(false);
  });
});
