
import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";

vi.mock("../components/Common_ui/Select/Select", () => ({
  default: ({ label, value, onChange, options = [], error }) => (
    <label>
      {label}
      <select
        aria-label={label}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select</option>
        {options.map((option) => {
          const optionValue =
            typeof option === "string" ? option : option.value;
          const optionLabel =
            typeof option === "string" ? option : option.label;

          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
      {error && <span>{error}</span>}
    </label>
  ),
}));

vi.mock("react-hot-toast", () => ({
  default: {
    success: vi.fn(),
    error: vi.fn(),
    __esModule: true,
  },
}));

import CorporateCtaBar from "../pages/Candidate/Premium/CorporateLaunchpad/components/CorporateCtaBar";
import CorporateFaqSection from "../pages/Candidate/Premium/CorporateLaunchpad/components/CorporateFaqSection";
import CorporateHeroBanner from "../pages/Candidate/Premium/CorporateLaunchpad/components/CorporateHeroBanner";
import CorporateRegistrationModal from "../pages/Candidate/Premium/CorporateLaunchpad/components/CorporateRegistrationModal";
import ProgramInvestment from "../pages/Candidate/Premium/CorporateLaunchpad/components/ProgramInvestment";
import TwelveMonthJourney from "../pages/Candidate/Premium/CorporateLaunchpad/components/TwelveMonthJourney";
import WhatYouBuild from "../pages/Candidate/Premium/CorporateLaunchpad/components/WhatYouBuild";

const data = {
  name: "Career Launchpad",
  price: 120000,
  registrationCharge: 1000,
  programDuration: 12,
  candidateWaitlist: 500,
  deploymentCommitment: 60,
  description: "Practical career program",
  isActive: true,
};

describe("Corporate presentational components", () => {
  it("covers CTA available/disabled labels and callbacks", () => {
    const onRegister = vi.fn();
    const onTalk = vi.fn();

    const { rerender } = render(
      <CorporateCtaBar
        onRegister={onRegister}
        onTalk={onTalk}
        programData={data}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /register now/i })
    );
    fireEvent.click(
      screen.getByRole("button", { name: /help & enquiry/i })
    );

    expect(onRegister).toHaveBeenCalled();
    expect(onTalk).toHaveBeenCalled();

    rerender(
      <CorporateCtaBar
        onRegister={onRegister}
        onTalk={onTalk}
        programData={{ ...data, isActive: false }}
      />
    );

    expect(
      screen.getByRole("button", { name: /view notice/i })
    ).toBeInTheDocument();
  });

  it("renders FAQ content and toggles open/closed questions", () => {
    render(<CorporateFaqSection programData={data} />);

    expect(
      screen.getByText(/you pay ₹1,000 at registration/i)
    ).toBeInTheDocument();

    const second = screen.getByRole("button", {
      name: /what does the 60-day deployment commitment mean/i,
    });

    fireEvent.click(second);

    expect(
      screen.getByText(
        /Hireshala commits to deploying eligible registered candidates/i
      )
    ).toBeInTheDocument();

    fireEvent.click(second);

    expect(
      screen.queryByText(
        /Hireshala commits to deploying eligible registered candidates/i
      )
    ).not.toBeInTheDocument();
  });

  it("uses defaults when Corporate components receive no program data", () => {
    render(
      <CorporateHeroBanner
        onExplore={vi.fn()}
        onQuestion={vi.fn()}
        onApply={vi.fn()}
      />
    );

    expect(screen.getByText("Corporate Launchpad")).toBeInTheDocument();
    expect(screen.getByText("₹1,20,000")).toBeInTheDocument();

    cleanup();

    render(<ProgramInvestment onEnroll={vi.fn()} onAsk={vi.fn()} />);

    expect(screen.getAllByText(/₹1,000/).length).toBeGreaterThan(0);

    cleanup();

    render(<TwelveMonthJourney />);

    expect(screen.getAllByText(/60 days/i).length).toBeGreaterThan(0);

    cleanup();

    render(<WhatYouBuild />);

    expect(
      screen.getByText("Partner Company Deployment")
    ).toBeInTheDocument();
  });

  it("renders custom data and fires hero/investment callbacks", () => {
    const onApply = vi.fn();
    const onQuestion = vi.fn();
    const onEnroll = vi.fn();
    const onAsk = vi.fn();

    render(
      <CorporateHeroBanner
        onExplore={vi.fn()}
        onQuestion={onQuestion}
        onApply={onApply}
        programData={{ ...data, isActive: false }}
      />
    );

    expect(screen.getByText("View Notice")).toBeInTheDocument();

    expect(
      screen.getByText((_, element) =>
        element?.textContent?.includes("₹1,19,000") &&
        element.children.length === 0
      )
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /view notice/i })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /help & enquiry/i })
    );

    expect(onApply).toHaveBeenCalled();
    expect(onQuestion).toHaveBeenCalled();

    cleanup();

    render(
      <ProgramInvestment
        onEnroll={onEnroll}
        onAsk={onAsk}
        programData={{ ...data, isActive: false }}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /view notice/i })
    );

    fireEvent.click(
      screen.getByRole("button", { name: /ask about fees/i })
    );

    expect(onEnroll).toHaveBeenCalled();
    expect(onAsk).toHaveBeenCalled();
  });
});

describe("CorporateRegistrationModal", () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("renders nothing when closed", () => {
    const { container } = render(
      <CorporateRegistrationModal
        isOpen={false}
        onClose={vi.fn()}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });

  it("prefills user data and validates every required field", async () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        email: "user@example.com",
        firstName: "Nitin",
        lastName: "Yadav",
      })
    );

    render(
      <CorporateRegistrationModal
        isOpen
        onClose={vi.fn()}
      />
    );

    expect(
      screen.getByDisplayValue("user@example.com")
    ).toBeInTheDocument();

    expect(
      screen.getByDisplayValue("Nitin Yadav")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: /continue registration/i,
      })
    );

    await waitFor(() => {
      expect(
        screen.getByText("Mobile number is required")
      ).toBeInTheDocument();
    });

    expect(
      screen.getByText("Please select your education")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Please select your preferred domain")
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Please confirm the payment and program terms"
      )
    ).toBeInTheDocument();
  });

  it("validates invalid mobile/email and accepts a valid form", async () => {
    const onClose = vi.fn();

    const { container } = render(
      <CorporateRegistrationModal
        isOpen
        onClose={onClose}
      />
    );

    // Let React's custom validation run instead of browser-native validation.
    container.querySelector("form").noValidate = true;

    fireEvent.change(
      screen.getByPlaceholderText("Enter your full name"),
      {
        target: {
          name: "fullName",
          value: "Nitin",
        },
      }
    );

    fireEvent.change(
      screen.getByPlaceholderText("Enter mobile number"),
      {
        target: {
          name: "mobileNumber",
          value: "123",
        },
      }
    );

    fireEvent.change(
      screen.getByPlaceholderText("you@example.com"),
      {
        target: {
          name: "email",
          value: "bad",
        },
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /continue registration/i,
      })
    );

    expect(
      screen.getByText(/valid 10-digit mobile/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/valid email address/i)
    ).toBeInTheDocument();

    fireEvent.change(
      screen.getByPlaceholderText("Enter mobile number"),
      {
        target: {
          name: "mobileNumber",
          value: "9876543210",
        },
      }
    );

    fireEvent.change(
      screen.getByPlaceholderText("you@example.com"),
      {
        target: {
          name: "email",
          value: "nitin@example.com",
        },
      }
    );

    fireEvent.change(
      screen.getByRole("combobox", { name: "Education" }),
      {
        target: {
          value: "B.Tech / B.E.",
        },
      }
    );

    fireEvent.change(
      screen.getByRole("combobox", {
        name: "Preferred Domain",
      }),
      {
        target: {
          value: "Full Stack Development",
        },
      }
    );

    fireEvent.change(
      screen.getByRole("combobox", {
        name: /Payment and program terms/i,
      }),
      {
        target: {
          value: "confirmed",
        },
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /continue registration/i,
      })
    );

    await waitFor(() => {
      expect(onClose).toHaveBeenCalled();
    });

    const savedDraft = localStorage.getItem(
  "corporateLaunchpad_draft_nitin@example.com"
);

expect(savedDraft).not.toBeNull();

expect(JSON.parse(savedDraft)).toEqual(
  expect.objectContaining({
    fullName: "Nitin",
    mobileNumber: "9876543210",
    email: "nitin@example.com",
    education: "B.Tech / B.E.",
    careerDomain: "Full Stack Development",
    termsAccepted: true,
  })
);
  });
});

