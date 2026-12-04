import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("react-hot-toast", () => ({
  default: Object.assign(vi.fn(), {
    success: vi.fn(),
    error: vi.fn(),
  }),
}));

vi.mock("../services/candidate/candidateServices", () => ({
  getCandidateEmail: vi.fn(),
  getCandidateProfile: vi.fn(),
  updateCandidateEmail: vi.fn(),
  updateCandidatePersonal: vi.fn(),
  addPremiumApplication: vi.fn(),
  uploadCandidateResume: vi.fn(),
}));

vi.mock("../utils/api", () => ({
  default: {
    get: vi.fn(),
  },
}));

vi.mock("../hooks/useProgramPricing", () => ({
  default: () => ({
    internshipProgram: {
      name: "Premium Internship Program",
      price: 10000,
      isActive: true,
    },
  }),
}));

vi.mock("../utils/helper/tokenStorage", () => ({
  tokenStorage: {
    getCandidateUniqueId: vi.fn(() => "HRS12345"),
  },
}));

import toast from "react-hot-toast";
import apiClient from "../utils/api";
import {
  getCandidateEmail,
  getCandidateProfile,
  addPremiumApplication,
} from "../services/candidate/candidateServices";
import PremiumInternshipApplicationForm from "../pages/Candidate/Premium/PremiumInternshipProgram/PremiumInternshipApplicationForm";
import InternshipEnrollmentDashboard from "../pages/Candidate/Premium/PremiumInternshipProgram/InternshipEnrollmentDashboard";

function renderApplicationForm() {
  return render(
    <MemoryRouter initialEntries={["/student/premium/internship-program/apply"]}>
      <PremiumInternshipApplicationForm />
    </MemoryRouter>
  );
}

async function fillRequiredApplicationFields() {
  await waitFor(() => {
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue("Arjun Sharma");
  });

  fireEvent.click(screen.getByRole("button", { name: /Preferred Domain/i }));
  fireEvent.click(screen.getByRole("button", { name: "Web Development" }));

  fireEvent.click(screen.getByRole("button", { name: /Joining Availability/i }));
  fireEvent.click(screen.getByRole("button", { name: "Immediate" }));

  fireEvent.click(screen.getByRole("button", { name: /Preferred Work Mode/i }));
  fireEvent.click(screen.getByRole("button", { name: "Remote" }));

  for (const skill of ["HTML", "CSS", "JavaScript", "React", "Node.js"]) {
    fireEvent.click(screen.getByRole("button", { name: skill }));
    fireEvent.click(screen.getByRole("button", { name: "Intermediate" }));
  }

  fireEvent.change(screen.getByLabelText(/Project Experience/i), {
    target: { value: "Built a full-stack web app" },
  });
  fireEvent.change(screen.getByLabelText(/Previous Internship Experience/i), {
    target: { value: "Frontend Developer Intern" },
  });
  fireEvent.change(screen.getByLabelText(/Motivation Statement/i), {
    target: { value: "Eager to contribute and learn." },
  });

  const checkboxes = screen.getAllByRole("checkbox");
  for (const checkbox of checkboxes) {
    fireEvent.click(checkbox);
  }
}

describe("PremiumInternshipApplicationForm submission synchronization", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    window.scrollTo = vi.fn();

    getCandidateProfile.mockResolvedValue({
      success: true,
      data: {
        data: {
          _id: "cand-1",
          firstName: "Arjun",
          lastName: "Sharma",
          email: "arjun@example.com",
          contactNumber: "9876543210",
          college: "IIT Delhi",
          graduationYear: 2026,
          degree: "B.Tech",
          preferredLocation: ["Bengaluru"],
        },
      },
    });
    getCandidateEmail.mockResolvedValue({
      success: true,
      data: { data: { email: "arjun@example.com" } },
    });
  });

  it("updates localStorage and navigates to enrollment dashboard with replace: true after successful submission", async () => {
    localStorage.setItem("premiumInternshipDraft", JSON.stringify({ domain: "Web Development" }));
    addPremiumApplication.mockResolvedValueOnce({
      success: true,
      data: { applicationStatus: "SUBMITTED" },
    });

    renderApplicationForm();
    await fillRequiredApplicationFields();

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    await waitFor(() => {
      expect(addPremiumApplication).toHaveBeenCalledTimes(1);
    });

    expect(localStorage.getItem("premiumInternshipDraft")).toBeNull();
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(toast.success).toHaveBeenCalledWith(
      "Internship application submitted successfully!"
    );
    expect(mockNavigate).toHaveBeenCalledWith(
      "/student/internship-program/enrolled",
      { replace: true }
    );
  });

  it("prevents duplicate API requests on rapid double-click", async () => {
    let resolveSubmit;
    addPremiumApplication.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveSubmit = resolve;
        })
    );

    renderApplicationForm();
    await fillRequiredApplicationFields();

    const submitButton = screen.getByRole("button", {
      name: /Submit Application/i,
    });

    fireEvent.click(submitButton);
    fireEvent.click(submitButton);

    expect(addPremiumApplication).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveSubmit({
        success: true,
        data: { applicationStatus: "SUBMITTED" },
      });
    });

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        "/student/internship-program/enrolled",
        { replace: true }
      );
    });
    expect(addPremiumApplication).toHaveBeenCalledTimes(1);
  });

  it("handles already-submitted response safely without misleading generic error toast", async () => {
    addPremiumApplication.mockResolvedValueOnce({
      success: false,
      message: "Application has already been submitted.",
    });

    renderApplicationForm();
    await fillRequiredApplicationFields();

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        "/student/internship-program/enrolled",
        { replace: true }
      );
    });

    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(toast.error).not.toHaveBeenCalledWith(
      "An error occurred while submitting your application."
    );
  });

  it("handles thrown already-submitted rejection safely and navigates to enrollment dashboard", async () => {
    addPremiumApplication.mockRejectedValueOnce({
      response: { data: { message: "Application has already been submitted." } },
    });

    renderApplicationForm();
    await fillRequiredApplicationFields();

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        "/student/internship-program/enrolled",
        { replace: true }
      );
    });

    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(toast.error).not.toHaveBeenCalledWith(
      "An error occurred while submitting your application."
    );
  });

  it("unlocks submission lock after a generic submission error so the candidate can retry", async () => {
    addPremiumApplication
      .mockResolvedValueOnce({
        success: false,
        message: "Temporary server error",
      })
      .mockResolvedValueOnce({
        success: true,
        data: { applicationStatus: "SUBMITTED" },
      });

    renderApplicationForm();
    await fillRequiredApplicationFields();

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        "An error occurred while submitting your application."
      );
    });
    expect(mockNavigate).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        "/student/internship-program/enrolled",
        { replace: true }
      );
    });
    expect(addPremiumApplication).toHaveBeenCalledTimes(2);
  });

  it("handles navigation rejection after submission without showing a submission error toast", async () => {
    addPremiumApplication.mockResolvedValueOnce({
      success: true,
      data: { applicationStatus: "SUBMITTED" },
    });
    mockNavigate.mockRejectedValueOnce(new Error("Navigation failed"));
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    renderApplicationForm();
    await fillRequiredApplicationFields();

    fireEvent.click(screen.getByRole("button", { name: /Submit Application/i }));

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalledWith(
        "Internship application submitted successfully!"
      );
    });

    await waitFor(() => {
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        "Failed to navigate to enrollment dashboard:",
        expect.any(Error)
      );
    });
    expect(toast.error).not.toHaveBeenCalledWith(
      "An error occurred while submitting your application."
    );
    consoleErrorSpy.mockRestore();
  });
});

function renderEnrollmentDashboard() {
  return render(
    <MemoryRouter initialEntries={["/student/internship-program/enrolled"]}>
      <Routes>
        <Route
          path="/student/internship-program/enrolled"
          element={<InternshipEnrollmentDashboard />}
        />
        <Route
          path="/student/go-premium/internship-program"
          element={<div>Program Landing Page</div>}
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("InternshipEnrollmentDashboard live verification", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("renders enrollment dashboard when localStorage is initially empty and payment quote confirms alreadyPaid: true", async () => {
    let resolveQuote;
    apiClient.get.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveQuote = resolve;
        })
    );

    renderEnrollmentDashboard();

    // Should wait for API verification instead of redirecting immediately
    expect(screen.getByText(/Verifying enrollment/i)).toBeInTheDocument();
    expect(screen.queryByText("Program Landing Page")).not.toBeInTheDocument();

    await act(async () => {
      resolveQuote({
        data: {
          data: {
            alreadyPaid: true,
            amount: 10000,
          },
        },
      });
    });

    await waitFor(() => {
      expect(screen.getByText("Internship Enrollment")).toBeInTheDocument();
    });
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(screen.queryByText("Program Landing Page")).not.toBeInTheDocument();
  });

  it("clears enrollment localStorage keys and redirects only when API returns alreadyPaid: false", async () => {
    localStorage.setItem("internshipProgramEnrolled", "true");
    localStorage.setItem("internshipEnrollment", JSON.stringify({ status: "Waiting List" }));

    let resolveQuote;
    apiClient.get.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveQuote = resolve;
        })
    );

    renderEnrollmentDashboard();

    expect(screen.getByText("Internship Enrollment")).toBeInTheDocument();

    await act(async () => {
      resolveQuote({
        data: {
          data: {
            alreadyPaid: false,
            amount: 10000,
          },
        },
      });
    });

    await waitFor(() => {
      expect(screen.getByText("Program Landing Page")).toBeInTheDocument();
    });
    expect(localStorage.getItem("internshipProgramEnrolled")).toBeNull();
    expect(localStorage.getItem("internshipEnrollment")).toBeNull();
  });

  it("preserves cached enrollment state and shows non-blocking Retry banner on 401", async () => {
    localStorage.setItem("internshipProgramEnrolled", "true");
    localStorage.setItem("internshipEnrollment", JSON.stringify({ enrollmentId: "HS-1" }));
    apiClient.get.mockRejectedValueOnce({
      response: { status: 401, data: { message: "Unauthorized" } },
    });

    renderEnrollmentDashboard();

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/session could not be verified/i);
    });
    expect(screen.getByText("Internship Enrollment")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(localStorage.getItem("internshipEnrollment")).toBeTruthy();
    expect(screen.queryByText("Program Landing Page")).not.toBeInTheDocument();
  });

  it("preserves uncached state and shows error screen with Retry on 404 without redirecting", async () => {
    apiClient.get.mockRejectedValueOnce({
      response: { status: 404, data: { message: "Candidate profile not found" } },
    });

    renderEnrollmentDashboard();

    await waitFor(() => {
      expect(screen.getByText(/Unable to Verify Enrollment/i)).toBeInTheDocument();
    });
    expect(screen.getByRole("alert")).toHaveTextContent(/candidate profile could not be found/i);
    expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
    expect(screen.queryByText("Program Landing Page")).not.toBeInTheDocument();
  });

  it("preserves cached enrollment state and shows Retry on 503 without clearing localStorage", async () => {
    localStorage.setItem("internshipProgramEnrolled", "true");
    localStorage.setItem("internshipEnrollment", JSON.stringify({ enrollmentId: "HS-1" }));
    apiClient.get.mockRejectedValueOnce({
      response: { status: 503, data: { message: "Pricing unavailable" } },
    });

    renderEnrollmentDashboard();

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/temporarily unavailable/i);
    });
    expect(screen.getByText("Internship Enrollment")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(localStorage.getItem("internshipEnrollment")).toBeTruthy();
    expect(screen.queryByText("Program Landing Page")).not.toBeInTheDocument();
  });

  it("does not redirect on network error and preserves enrollment state with Retry", async () => {
    localStorage.setItem("internshipProgramEnrolled", "true");
    localStorage.setItem("internshipEnrollment", JSON.stringify({ enrollmentId: "HS-1" }));
    apiClient.get.mockRejectedValueOnce(new Error("Network Error"));

    renderEnrollmentDashboard();

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/check your connection/i);
    });
    expect(screen.getByText("Internship Enrollment")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(localStorage.getItem("internshipEnrollment")).toBeTruthy();
    expect(screen.queryByText("Program Landing Page")).not.toBeInTheDocument();
  });

  it("preserves enrollment state on malformed response without an explicit alreadyPaid boolean", async () => {
    localStorage.setItem("internshipProgramEnrolled", "true");
    localStorage.setItem("internshipEnrollment", JSON.stringify({ enrollmentId: "HS-1" }));
    apiClient.get.mockResolvedValueOnce({
      data: {
        data: {
          amount: 10000,
        },
      },
    });

    renderEnrollmentDashboard();

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/Unable to verify your enrollment status/i);
    });
    expect(screen.getByText("Internship Enrollment")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
    expect(localStorage.getItem("internshipEnrollment")).toBeTruthy();
    expect(screen.queryByText("Program Landing Page")).not.toBeInTheDocument();
  });

  it("retries verification using the payment quote endpoint after a temporary failure and prevents overlapping retry requests", async () => {
    let resolveRetry;
    apiClient.get
      .mockRejectedValueOnce({
        response: { status: 503, data: { message: "Service unavailable" } },
      })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveRetry = resolve;
          })
      );

    renderEnrollmentDashboard();

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Retry/i })).toBeInTheDocument();
    });

    const retryButton = screen.getByRole("button", { name: /Retry/i });
    fireEvent.click(retryButton);
    fireEvent.click(retryButton);

    expect(apiClient.get).toHaveBeenCalledTimes(2);

    await act(async () => {
      resolveRetry({
        data: {
          data: {
            alreadyPaid: true,
            amount: 10000,
          },
        },
      });
    });

    await waitFor(() => {
      expect(screen.getByText("Internship Enrollment")).toBeInTheDocument();
    });

    expect(apiClient.get).toHaveBeenCalledTimes(2);
    expect(apiClient.get).toHaveBeenNthCalledWith(
      1,
      "/premium/internship-program/payment/quote"
    );
    expect(apiClient.get).toHaveBeenNthCalledWith(
      2,
      "/premium/internship-program/payment/quote"
    );
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
  });

  it("does not update state or localStorage after component unmount", async () => {
    let resolveQuote;
    apiClient.get.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveQuote = resolve;
        })
    );

    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const { unmount } = render(
      <MemoryRouter initialEntries={["/student/internship-program/enrolled"]}>
        <Routes>
          <Route
            path="/student/internship-program/enrolled"
            element={<InternshipEnrollmentDashboard />}
          />
          <Route
            path="/student/go-premium/internship-program"
            element={<div>Program Landing Page</div>}
          />
        </Routes>
      </MemoryRouter>
    );

    unmount();

    await act(async () => {
      resolveQuote({
        data: {
          data: {
            alreadyPaid: true,
            amount: 10000,
          },
        },
      });
    });

    expect(localStorage.getItem("internshipProgramEnrolled")).toBeNull();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    consoleErrorSpy.mockRestore();
  });
});
