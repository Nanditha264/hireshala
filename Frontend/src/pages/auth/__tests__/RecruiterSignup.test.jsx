import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import RecruiterSignup from "../RecruiterSignup/RecruiterSignup";

const h = vi.hoisted(() => ({
  navigate: vi.fn(),
  getCompanyDirectory: vi.fn(),
  sendOtpHandler: vi.fn(),
}));

vi.mock("react-router-dom", () => ({
  useNavigate: () => h.navigate,
  Link: ({ children }) => <a>{children}</a>,
}));

vi.mock("react-hot-toast", () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

vi.mock("../../../services/recuriter/recruiter-auth", () => ({
  getCompanyDirectory: h.getCompanyDirectory,
  sendOtpHandler: h.sendOtpHandler,
  recruiterSignup: vi.fn(),
}));

vi.mock("../../../utils/helper/tokenStorage", () => ({
  tokenStorage: {
    setRecruiterSignupInfo: vi.fn(),
    clearRecruiterSignupInfo: vi.fn(),
    getRecruiterSignupInfo: vi.fn(),
  },
}));

vi.mock("../components/RecruiterLeftHero", () => ({ default: () => <div /> }));
vi.mock("../CandidateLogin/components/BackButton", () => ({
  default: () => <button type="button">Back</button>,
}));

describe("RecruiterSignup company selection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    localStorage.clear();
    h.getCompanyDirectory.mockResolvedValue({
      success: true,
      data: {
        data: {
          companies: [
            {
              _id: "65b2a1f8c1234567890abcde",
              organizationName: "Acme Inc",
              companyType: "Private",
            },
          ],
        },
      },
    });
    h.sendOtpHandler.mockResolvedValue({ success: true });
  });

  it("stores the selected directory company id with the pending signup", async () => {
    render(<RecruiterSignup />);

    fireEvent.change(screen.getByPlaceholderText("John"), {
      target: { value: "Asha" },
    });
    fireEvent.change(screen.getByPlaceholderText("Doe"), {
      target: { value: "Rao" },
    });

    const companyInput = screen.getByPlaceholderText("Enter Company Name");
    fireEvent.focus(companyInput);
    const option = await screen.findByText("Acme Inc");
    fireEvent.mouseDown(option);

    expect(companyInput.value).toBe("Acme Inc");
    expect(h.getCompanyDirectory).toHaveBeenCalledWith({ search: "", limit: 20 });

    fireEvent.change(screen.getByPlaceholderText("name@company.com"), {
      target: { value: "asha@acme.com" },
    });
    const passwords = screen.getAllByPlaceholderText("••••••••");
    fireEvent.change(passwords[0], { target: { value: "Strong@123" } });
    fireEvent.change(passwords[1], { target: { value: "Strong@123" } });

    fireEvent.click(screen.getByRole("button", { name: "SignUp" }));

    await waitFor(() => expect(h.sendOtpHandler).toHaveBeenCalledTimes(1));
    const pending = JSON.parse(sessionStorage.getItem("pendingRecruiterSignup"));
    expect(pending.companyId).toBe("65b2a1f8c1234567890abcde");
    expect(h.navigate).toHaveBeenCalledWith("/recruiter-email-verification", {
      state: { email: "asha@acme.com", fromSignup: true },
    });
  });

  it("clears the selected id when the company field is edited", async () => {
    render(<RecruiterSignup />);
    const companyInput = screen.getByPlaceholderText("Enter Company Name");

    fireEvent.focus(companyInput);
    fireEvent.mouseDown(await screen.findByText("Acme Inc"));
    fireEvent.change(companyInput, { target: { value: "Acme" } });

    // Submitting with an unlisted company should not carry a directory id.
    fireEvent.change(screen.getByPlaceholderText("John"), {
      target: { value: "Asha" },
    });
    fireEvent.change(screen.getByPlaceholderText("Doe"), {
      target: { value: "Rao" },
    });
    fireEvent.change(screen.getByPlaceholderText("name@company.com"), {
      target: { value: "asha@newco.com" },
    });
    const passwords = screen.getAllByPlaceholderText("••••••••");
    fireEvent.change(passwords[0], { target: { value: "Strong@123" } });
    fireEvent.change(passwords[1], { target: { value: "Strong@123" } });
    fireEvent.click(screen.getByRole("button", { name: "SignUp" }));

    await waitFor(() => expect(h.sendOtpHandler).toHaveBeenCalledTimes(1));
    const pending = JSON.parse(sessionStorage.getItem("pendingRecruiterSignup"));
    expect(pending.companyId).toBeNull();
  });
});
