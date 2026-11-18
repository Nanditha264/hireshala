import { describe, it, expect, vi, beforeEach } from "vitest";
import API from "../../../utils/api";
import {
  getCompanyDirectory,
  recruiterSignup,
} from "../recruiter-auth";

vi.mock("../../../utils/api", () => ({
  default: { get: vi.fn(), post: vi.fn() },
}));

describe("recruiter auth services", () => {
  beforeEach(() => vi.clearAllMocks());

  it("sends companyId when a directory company was selected", async () => {
    API.post.mockResolvedValue({ data: { success: true, data: { user: { role: "recruiter" } } } });

    await recruiterSignup({
      firstName: "Asha",
      lastName: "Rao",
      companyName: "Acme Inc",
      companyId: "65b2a1f8c1234567890abcde",
      email: "asha@acme.com",
      password: "Strong@123",
      confirmPassword: "Strong@123",
    });

    expect(API.post).toHaveBeenCalledWith("/recruiter/signup", {
      firstName: "Asha",
      lastName: "Rao",
      companyName: "Acme Inc",
      companyId: "65b2a1f8c1234567890abcde",
      email: "asha@acme.com",
      password: "Strong@123",
      confirmPassword: "Strong@123",
    });
  });

  it("omits companyId for a custom/unlisted company", async () => {
    API.post.mockResolvedValue({ data: { success: true, data: {} } });

    await recruiterSignup({
      firstName: "Asha",
      lastName: "Rao",
      companyName: "New Co",
      email: "asha@newco.com",
      password: "Strong@123",
      confirmPassword: "Strong@123",
    });

    const payload = API.post.mock.calls[0][1];
    expect(payload).not.toHaveProperty("companyId");
  });

  it("fetches the public company directory with search params", async () => {
    API.get.mockResolvedValue({ data: { success: true, data: { companies: [] } } });

    const result = await getCompanyDirectory({ search: "acme", limit: 20 });

    expect(API.get).toHaveBeenCalledWith("/companies/directory", {
      params: { search: "acme", limit: 20 },
    });
    expect(result.success).toBe(true);
  });
});
